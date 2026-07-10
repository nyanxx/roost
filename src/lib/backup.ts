/**
 * GitHub's archive endpoints only work via a real browser navigation, not
 * `fetch()` — codeload.github.com's response has a fixed
 * `Access-Control-Allow-Origin: https://render.githubusercontent.com`, so any
 * cross-origin `fetch()` (authenticated or not) is blocked by CORS. A plain
 * navigation/download isn't subject to CORS at all, but it also can't carry
 * an Authorization header — so this only works for public repos.
 */
export function buildArchiveUrl(owner: string, repo: string, branch: string): string {
  return `https://codeload.github.com/${owner}/${repo}/zip/refs/heads/${branch}`
}

/**
 * Fallback for private repos: GitHub's own web UI download link. It only
 * succeeds if the user is separately signed into github.com in this browser
 * (session cookies authenticate it), which Roost's token-only auth can't do.
 */
export function buildGithubWebArchiveUrl(owner: string, repo: string, branch: string): string {
  return `https://github.com/${owner}/${repo}/archive/refs/heads/${branch}.zip`
}

/**
 * A synthetic click on an <a> (rather than `window.open`) so this reads as a
 * direct user-initiated navigation, not a popup — `window.open` with
 * `noopener` always returns `null` regardless of whether it actually worked,
 * so it can't be used to detect success/failure here either way.
 */
export function triggerArchiveDownload(owner: string, repo: string, branch: string): void {
  const url = buildArchiveUrl(owner, repo, branch)
  const link = document.createElement("a")
  link.href = url
  link.rel = "noopener"
  link.target = "_blank"
  document.body.appendChild(link)
  link.click()
  link.remove()
}
