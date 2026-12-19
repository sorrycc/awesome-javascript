import { appendFile, readFile } from 'node:fs/promises'
import { setTimeout as sleep } from 'node:timers/promises'

const day = 86_400_000
const minimumStars = 100
const minimumAge = 90 * day
const gracePeriod = 7 * day

const incompleteLabel = 'checklist:incomplete'
const reviewLabel = 'checklist:needs-review'
const exemptLabel = 'checklist:exempt'

function readField(lines, name) {
  const match = lines.filter(line => line.startsWith(`${name}:`))
  return match.length === 1 ? match[0].slice(name.length + 1).trim() : ''
}

function githubRepository(url) {
  const match = url.match(/^https:\/\/github\.com\/([a-z0-9][a-z0-9-]*)\/([\w.-]+)\/?$/i)
  if (!match || match[2] === '.' || match[2] === '..') return null
  return `${match[1]}/${match[2]}`
}

function readSubmission(body, checklist) {
  const lines = body.replace(/<!--[\s\S]*?-->/g, '').split(/\r?\n/)
  const type = readField(lines, 'Change type').toLowerCase()
  if (type !== 'new submission') return { type }

  const checked = new Set(lines.filter(line => /^- \[[xX]\] /.test(line))
    .map(line => line.slice(6).trim()))
  const missing = checklist.filter(item => !checked.has(item))
    .map(item => item.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1'))
  const repository = githubRepository(readField(lines, 'Repository'))
  const fields = ['Relationship to the resource', 'Reason for inclusion']
    .filter(name => !readField(lines, name))

  return { type, repository, missing, fields }
}

function readmeChanges(files) {
  const readme = files.find(file => file.filename === 'README.md' || file.previous_filename === 'README.md')
  if (!readme) return { added: [], removed: [] }
  if (readme.status !== 'modified' || !readme.patch) return null

  const added = []
  const removed = []
  let addedLines = 0
  let removedLines = 0
  for (const line of readme.patch.split('\n')) {
    if (line[0] !== '+' && line[0] !== '-') continue
    const isAddition = line[0] === '+'
    if (isAddition) addedLines++
    else removedLines++

    const content = line.slice(1)
    const entry = content.match(/^\s*[*+-] +\[[^\]]+\]\((https?:\/\/[^\s)]+)\)/)
    if (entry) {
      const entries = isAddition ? added : removed
      entries.push(entry[1])
    } else if (isAddition && /\]\((?!#)|\]\[|<a\b|^\s*[*+-] +<?https?:/i.test(content)) {
      return null
    }
  }

  if (addedLines !== readme.additions || removedLines !== readme.deletions) return null
  return { added, removed }
}

function unmatchedEntries({ added, removed }) {
  const remaining = removed.slice()
  const additions = added.filter(url => {
    const index = remaining.indexOf(url)
    if (index === -1) return true
    remaining.splice(index, 1)
    return false
  })
  return { additions, removals: remaining.length }
}

class RateLimitError extends Error {}

async function githubErrorMessage(response) {
  const text = await response.text().catch(() => '')
  let message
  try {
    message = JSON.parse(text)?.message
  } catch {
    message = text
  }
  return typeof message === 'string' ? message.slice(0, 500).replace(/\s+/g, ' ') : ''
}

function rateLimitDelay({ status, headers }, message) {
  const exhausted = headers.get('x-ratelimit-remaining') === '0'
  const retryAfter = headers.get('retry-after')
  const limited = exhausted || retryAfter || /rate limit/i.test(message)
  if (status !== 429 && !(status === 403 && limited)) return null

  const wait = Number(retryAfter) * 1000
  if (!exhausted) return wait || 60_000
  const reset = Number(headers.get('x-ratelimit-reset')) * 1000
  if (!reset) return Infinity
  return Math.max(1000, wait, reset - Date.now() + 1000)
}

async function github(path, retry = true) {
  const url = new URL(path, 'https://api.github.com')
  if (url.origin !== 'https://api.github.com') throw new Error('Unexpected GitHub API origin')
  const response = await fetch(url, {
    redirect: 'error',
    headers: { Accept: 'application/vnd.github+json' },
    signal: AbortSignal.timeout(20_000),
  })

  if (!response.ok) {
    const names = ['x-github-request-id', 'x-ratelimit-resource', 'x-ratelimit-limit',
      'x-ratelimit-used', 'x-ratelimit-remaining', 'x-ratelimit-reset', 'retry-after', 'content-type']
    const headers = Object.fromEntries(names.filter(name => response.headers.has(name))
      .map(name => [name, response.headers.get(name)]))
    console.log(`GET ${url.pathname} HTTP ${response.status} ${JSON.stringify(headers)}`)

    const message = await githubErrorMessage(response)
    const detail = `GitHub API returned HTTP ${response.status} for ${url.pathname}. ${message}`.trim()
    const delay = rateLimitDelay(response, message)
    if (retry && delay !== null && delay <= 60_000) {
      console.error(JSON.stringify(detail))
      console.log(`GitHub API rate limit reached. Retrying in ${Math.ceil(delay / 1000)} seconds.`)
      await sleep(delay)
      return github(path, false)
    }
    if (delay !== null) throw new RateLimitError(detail)
    throw new Error(detail)
  }

  const links = Object.fromEntries(
    [...(response.headers.get('link') ?? '').matchAll(/<([^>]+)>; rel="([^"]+)"/g)]
      .map(([, target, relation]) => [relation, target]),
  )
  return { data: await response.json(), links }
}

async function list(path, pageItems = data => data) {
  const items = []
  const visited = new Set()
  while (path) {
    if (visited.has(path)) throw new Error('GitHub API returned a repeated pagination link.')
    visited.add(path)
    const { data, links } = await github(path)
    items.push(...pageItems(data))
    path = links.next
  }
  return items
}

async function repositoryCheck(repository) {
  const path = `/repos/${repository}`
  const { data } = await github(path)
  if (!Number.isInteger(data.stargazers_count)) {
    return { review: 'GitHub did not return a star count.' }
  }
  if (data.stargazers_count < minimumStars) {
    return { incomplete: [`The repository has ${data.stargazers_count} stars. At least ${minimumStars} are required.`] }
  }

  const first = await github(`${path}/commits?per_page=1`)
  if (first.links.next && !first.links.last) {
    return { review: 'GitHub did not provide a link to the oldest commit.' }
  }
  const last = first.links.last ? await github(first.links.last) : first
  const date = Date.parse(last.data[0]?.commit?.author?.date)
  if (!Number.isFinite(date) || date > Date.now()) {
    return { review: 'The oldest commit date could not be verified.' }
  }
  if (Date.now() - date < minimumAge) {
    return { incomplete: ['The repository has fewer than 90 days of commit history.'] }
  }
  return {}
}

async function check(pull, checklist, path) {
  const submission = readSubmission(pull.body ?? '', checklist)
  const { type } = submission
  if (type !== 'maintenance' && type !== 'new submission') {
    return { incomplete: ['Set Change type to New submission or Maintenance.'] }
  }

  if (type === 'new submission') {
    const { repository, missing, fields } = submission
    const problems = missing.map(item => `Check this item after meeting it: ${item}`)
    for (const field of fields) problems.push(`Fill in ${field}.`)
    if (!repository) problems.push('Enter the canonical GitHub repository URL or explain why you need an exemption.')
    if (problems.length) return { incomplete: problems }
  }

  const files = await list(`${path}/files?per_page=100`)
  const changes = files.length === pull.changed_files ? readmeChanges(files) : null
  if (!changes) return { review: 'The README changes could not be classified reliably.' }

  const { additions, removals } = unmatchedEntries(changes)
  if (type === 'maintenance') {
    if (additions.length > removals) {
      return { incomplete: ['Use New submission when adding a resource.'] }
    }
    return additions.length ? { review: 'A resource URL changed. Confirm whether it is the same project.' } : {}
  }

  if (additions.length !== 1) {
    return { incomplete: ['Add or replace exactly one resource in README.md.'] }
  }
  const [resourceUrl] = additions
  if (changes.added.filter(url => url === resourceUrl).length > 1) {
    return { incomplete: ['The README diff repeats the submitted resource link.'] }
  }
  const entryRepository = githubRepository(resourceUrl)
  if (entryRepository && entryRepository.toLowerCase() !== submission.repository.toLowerCase()) {
    return { review: 'The README link and the submitted GitHub repository differ.' }
  }
  return repositoryCheck(submission.repository)
}

function hasLabel(pull, label) {
  return pull.labels.some(({ name }) => name === label)
}

async function gracePeriodExpired(repo, number) {
  const events = await list(`${repo}/issues/${number}/events?per_page=100`)
  const start = events.filter(event => event.event === 'reopened'
    || (event.event === 'labeled' && event.label?.name === incompleteLabel))
    .map(event => Date.parse(event.created_at))
    .filter(Number.isFinite)
    .reduce((latest, date) => Math.max(latest, date), 0)
  return start > 0 && Date.now() - start >= gracePeriod
}

async function checkPull(repo, number, checklist, scheduled) {
  const path = `${repo}/pulls/${number}`
  if (scheduled && !(await gracePeriodExpired(repo, number))) return

  const { data: pull } = await github(path)
  if (pull.state !== 'open') return
  if (scheduled && (pull.base.ref !== 'master' || !hasLabel(pull, incompleteLabel))) return
  if (pull.draft || hasLabel(pull, exemptLabel)) {
    console.log(`PR #${number}: Checklist skipped for a draft or exempt PR.`)
    return
  }

  return check(pull, checklist, path)
}

function reportPull(number, result) {
  if (result.review) {
    console.log(`::warning::PR #${number} needs a maintainer's review. ${result.review}`)
  } else if (result.incomplete) {
    console.log(`::warning::PR #${number} has an incomplete submission checklist.`)
    for (const problem of result.incomplete) console.log(`::warning::PR #${number}: ${problem}`)
    process.exitCode = 1
  } else {
    console.log(`PR #${number}: Checklist clear.`)
  }
}

function incompletePulls() {
  const query = `repo:${process.env.GITHUB_REPOSITORY} is:pr is:open base:master label:"${incompleteLabel}"`
  return list(`/search/issues?q=${encodeURIComponent(query)}&per_page=100`, page => {
    if (page.incomplete_results || page.total_count > 1000) {
      throw new Error('GitHub returned an incomplete search for labeled pull requests.')
    }
    return page.items
  })
}

async function dailySummary(repo, checklist) {
  const overdue = []
  const skipped = []
  let limited = false
  try {
    const pulls = await incompletePulls()
    for (const { number } of pulls) {
      const link = `[PR #${number}](https://github.com/${process.env.GITHUB_REPOSITORY}/pull/${number})`
      try {
        const result = await checkPull(repo, number, checklist, true)
        if (result?.incomplete) {
          overdue.push(`- ${link}`, ...result.incomplete.map(problem => `  - ${problem}`))
        }
      } catch (error) {
        if (error instanceof RateLimitError) throw error
        console.error(JSON.stringify(error.message))
        skipped.push(link)
      }
    }
  } catch (error) {
    if (!(error instanceof RateLimitError)) throw error
    console.error(JSON.stringify(error.message))
    limited = true
  }

  const lines = ['## Overdue submission checklists', '']
  if (overdue.length) {
    lines.push(...overdue)
  } else if (!limited && !skipped.length) {
    lines.push('No overdue submissions.')
  }
  if (skipped.length) lines.push('', `Could not verify ${skipped.join(', ')}.`)
  if (limited) lines.push('', 'The scan stopped at the GitHub API rate limit. Remaining checks will run tomorrow.')
  const summary = `${lines.join('\n')}\n`
  if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary)
  else console.log(summary)
}

async function main() {
  const event = JSON.parse(await readFile(process.env.GITHUB_EVENT_PATH, 'utf8'))
  if ((event.action === 'labeled' || event.action === 'unlabeled')
    && ![exemptLabel, incompleteLabel, reviewLabel].includes(event.label?.name)) return

  const repo = `/repos/${process.env.GITHUB_REPOSITORY}`
  const template = await readFile(new URL('PULL_REQUEST_TEMPLATE.md', import.meta.url), 'utf8')
  const checklist = template.split(/\r?\n/).filter(line => line.startsWith('- [ ] '))
    .map(line => line.slice(6).trim())
  if (checklist.length !== 5 || new Set(checklist).size !== 5) {
    throw new Error('The PR template must contain five distinct checklist items.')
  }

  if (process.env.GITHUB_EVENT_NAME === 'schedule') return dailySummary(repo, checklist)

  const number = event.pull_request?.number ?? event.number
  if (!Number.isInteger(number)) throw new Error('Missing pull request number.')
  try {
    const result = await checkPull(repo, number, checklist, false)
    if (result) reportPull(number, result)
  } catch (error) {
    console.log(`::warning::PR #${number} could not be verified. A maintainer can review it.`)
    console.error(JSON.stringify(error.message))
  }
}

await main()
