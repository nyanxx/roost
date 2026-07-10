import { useQuery } from "@tanstack/react-query"
import { createOctokit } from "@/lib/github"

export interface LanguageBreakdownEntry {
  language: string
  bytes: number
  percent: number
}

export function useRepoLanguages(token: string | undefined, owner: string, name: string) {
  return useQuery<LanguageBreakdownEntry[]>({
    queryKey: ["repo-languages", owner, name, token],
    queryFn: async () => {
      const octokit = createOctokit(token!)
      const { data } = await octokit.rest.repos.listLanguages({ owner, repo: name })
      const total = Object.values(data).reduce((sum: number, bytes) => sum + (bytes ?? 0), 0)
      return Object.entries(data)
        .map(([language, bytes]) => ({
          language,
          bytes: bytes ?? 0,
          percent: total > 0 ? ((bytes ?? 0) / total) * 100 : 0,
        }))
        .sort((a, b) => b.bytes - a.bytes)
    },
    enabled: Boolean(token) && Boolean(owner) && Boolean(name),
  })
}
