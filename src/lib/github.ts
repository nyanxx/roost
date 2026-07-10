import { Octokit } from "@octokit/rest"

export function createOctokit(token: string): Octokit {
  return new Octokit({ auth: token })
}

export type TokenValidationResult =
  | { ok: true; login: string }
  | { ok: false; reason: "invalid-token" | "insufficient-scope" | "network" }

function statusOf(err: unknown): number | undefined {
  return typeof err === "object" && err !== null && "status" in err
    ? (err as { status?: number }).status
    : undefined
}

/**
 * Cheapest validation available: getAuthenticated() confirms the token itself
 * is valid (401 if not), then a 1-item repos list confirms it actually carries
 * repo-read access (403/404 if the token is valid but scoped too narrowly).
 * Two minimal requests total against the 5,000/hr budget.
 */
export async function validateToken(token: string): Promise<TokenValidationResult> {
  const octokit = createOctokit(token)

  let login: string
  try {
    const { data } = await octokit.rest.users.getAuthenticated()
    login = data.login
  } catch (err) {
    if (statusOf(err) === 401) return { ok: false, reason: "invalid-token" }
    return { ok: false, reason: "network" }
  }

  try {
    await octokit.rest.repos.listForAuthenticatedUser({ per_page: 1 })
  } catch (err) {
    const status = statusOf(err)
    if (status === 403 || status === 404) return { ok: false, reason: "insufficient-scope" }
    return { ok: false, reason: "network" }
  }

  return { ok: true, login }
}

export type RepoFetchErrorInfo =
  | { type: "rate-limit"; retryAt: Date | null }
  | { type: "not-found" }
  | { type: "network" }
  | { type: "unknown" }

function headerOf(err: unknown, name: string): string | undefined {
  if (typeof err !== "object" || err === null) return undefined
  const response = (err as { response?: { headers?: Record<string, string> } }).response
  return response?.headers?.[name]
}

export function classifyRepoFetchError(err: unknown): RepoFetchErrorInfo {
  const status = statusOf(err)
  if (status === undefined) return { type: "network" }

  if (status === 403 || status === 429) {
    const remaining = headerOf(err, "x-ratelimit-remaining")
    const reset = headerOf(err, "x-ratelimit-reset")
    if (remaining === "0" && reset) {
      return { type: "rate-limit", retryAt: new Date(Number(reset) * 1000) }
    }
  }

  if (status === 404) return { type: "not-found" }

  return { type: "unknown" }
}

export function describeRepoFetchError(info: RepoFetchErrorInfo, subject = "repos"): string {
  if (info.type === "rate-limit") {
    if (info.retryAt) {
      const minutes = Math.max(1, Math.ceil((info.retryAt.getTime() - Date.now()) / 60_000))
      return `Couldn't load ${subject}. GitHub API rate limit reached, try again in ${minutes} minute${minutes === 1 ? "" : "s"}.`
    }
    return `Couldn't load ${subject}. GitHub API rate limit reached, try again later.`
  }
  if (info.type === "not-found") {
    return `Couldn't find ${subject}. It may not exist, or your token doesn't have access to it.`
  }
  if (info.type === "network") {
    return `Couldn't load ${subject}. Check your connection and try again.`
  }
  return `Couldn't load ${subject}. Something went wrong on GitHub's end, try again.`
}
