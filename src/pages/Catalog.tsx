import { useMemo, useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Skeleton } from "@/components/ui/skeleton"
import { TokenForm } from "@/components/TokenForm"
import { RepoCard } from "@/components/RepoCard"
import { TopBar } from "@/components/TopBar"
import { ErrorNotice } from "@/components/ErrorNotice"
import { useCredential } from "@/hooks/useCredential"
import { classifyRepoFetchError, describeRepoFetchError, validateToken } from "@/lib/github"
import { useRepos } from "@/lib/repos"
import { buildLanguageColorMap } from "@/lib/languageColors"

export default function Catalog() {
  const { credential, save, clear } = useCredential()
  const [excludeForks, setExcludeForks] = useState(true)
  const [excludeArchived, setExcludeArchived] = useState(true)

  const reposQuery = useRepos(credential?.value)
  const repos = reposQuery.data ?? []

  const filtered = useMemo(
    () =>
      repos.filter(
        (repo) => (!excludeForks || !repo.isFork) && (!excludeArchived || !repo.isArchived)
      ),
    [repos, excludeForks, excludeArchived]
  )

  const languageColorMap = useMemo(() => buildLanguageColorMap(repos), [repos])

  if (!credential) {
    return (
      <div className="mx-auto flex min-h-svh max-w-7xl flex-col items-center justify-center gap-6 px-4">
        <h1 className="text-2xl font-medium">Roost</h1>
        <TokenForm
          onSubmit={async (token) => {
            const result = await validateToken(token)
            if (result.ok) save(token)
            return result
          }}
        />
      </div>
    )
  }

  return (
    <div>
      <TopBar onDisconnect={clear} />
      <main className="mx-auto max-w-7xl space-y-4 px-4 py-6 sm:px-6">
        <div className="flex flex-wrap items-center gap-6 text-sm">
          <label className="flex items-center gap-2">
            <Checkbox checked={excludeForks} onCheckedChange={setExcludeForks} />
            Exclude forks
          </label>
          <label className="flex items-center gap-2">
            <Checkbox checked={excludeArchived} onCheckedChange={setExcludeArchived} />
            Exclude archived
          </label>
        </div>

        {reposQuery.isPending && <RepoGridSkeleton />}

        {reposQuery.isError && (
          <ErrorNotice
            message={describeRepoFetchError(classifyRepoFetchError(reposQuery.error))}
            onRetry={() => reposQuery.refetch()}
          />
        )}

        {reposQuery.isSuccess && repos.length === 0 && (
          <p className="text-sm text-muted-foreground">This account has no repos yet.</p>
        )}

        {reposQuery.isSuccess && repos.length > 0 && filtered.length === 0 && (
          <div className="text-sm text-muted-foreground">
            No repos match these filters.{" "}
            <button
              type="button"
              className="text-primary underline-offset-4 hover:underline"
              onClick={() => {
                setExcludeForks(false)
                setExcludeArchived(false)
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        {filtered.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((repo) => (
              <RepoCard key={repo.id} repo={repo} languageColorMap={languageColorMap} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

function RepoGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="space-y-3 rounded-lg border border-border p-4">
          <Skeleton className="h-5 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-4/5" />
        </div>
      ))}
    </div>
  )
}
