import { useMemo } from "react"
import { Navigate } from "react-router-dom"
import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"
import { TopBar } from "@/components/TopBar"
import { ErrorNotice } from "@/components/ErrorNotice"
import { LanguageBreakdown } from "@/components/LanguageBreakdown"
import { useCredential } from "@/hooks/useCredential"
import { classifyRepoFetchError, describeRepoFetchError } from "@/lib/github"
import { useRepos } from "@/lib/repos"
import { buildLanguageColorMap, languageBarClass } from "@/lib/languageColors"
import { computeLanguageStats } from "@/lib/stats"

export default function Stats() {
  const { credential, clear } = useCredential()
  const reposQuery = useRepos(credential?.value)
  const repos = useMemo(() => reposQuery.data ?? [], [reposQuery.data])

  const languageStats = useMemo(() => computeLanguageStats(repos), [repos])
  const languageColorMap = useMemo(() => buildLanguageColorMap(repos), [repos])
  const topLanguage = languageStats[0]

  if (!credential) {
    return <Navigate to="/app" replace />
  }

  return (
    <div>
      <TopBar onDisconnect={clear} />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
        <h1 className="text-2xl font-medium">Profile / Stats</h1>

        {reposQuery.isPending && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-14 w-full" />
              ))}
            </div>
            <Skeleton className="h-2 w-full rounded-full" />
          </div>
        )}

        {reposQuery.isError && (
          <ErrorNotice
            message={describeRepoFetchError(classifyRepoFetchError(reposQuery.error))}
            onRetry={() => reposQuery.refetch()}
          />
        )}

        {reposQuery.isSuccess && repos.length === 0 && (
          <p className="text-sm text-muted-foreground">This account has no repos yet.</p>
        )}

        {reposQuery.isSuccess && repos.length > 0 && (
          <>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-xs text-muted-foreground">Total repos</p>
                <p className="text-2xl font-medium">{repos.length}</p>
              </div>
              {topLanguage && (
                <div>
                  <p className="text-xs text-muted-foreground">Most-used language</p>
                  <p className="flex items-center gap-2 font-mono text-2xl font-medium">
                    <span
                      aria-hidden="true"
                      className={cn("size-2.5 rounded-full", languageBarClass(topLanguage.language, languageColorMap))}
                    />
                    {topLanguage.language}
                  </p>
                </div>
              )}
              <div>
                <p className="text-xs text-muted-foreground">Languages used</p>
                <p className="text-2xl font-medium">{languageStats.length}</p>
              </div>
            </div>

            <div>
              <h2 className="mb-2 text-sm font-medium text-muted-foreground">
                Language breakdown
              </h2>
              <LanguageBreakdown entries={languageStats} colorMap={languageColorMap} />
            </div>
          </>
        )}
      </main>
    </div>
  )
}
