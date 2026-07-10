import type { RepoSummary } from "@/lib/repos"

export interface LanguageStat {
  language: string
  count: number
  percent: number
}

/**
 * Ranked descending by repo count — this order is also what
 * `languageColors.ts`'s chart-token assignment relies on, so the most-used
 * language stays chart-1 everywhere it's shown.
 */
export function computeLanguageStats(repos: RepoSummary[]): LanguageStat[] {
  const counts = new Map<string, number>()
  let total = 0
  for (const repo of repos) {
    if (!repo.language) continue
    counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1)
    total++
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([language, count]) => ({
      language,
      count,
      percent: total > 0 ? (count / total) * 100 : 0,
    }))
}
