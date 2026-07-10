import { useMemo } from "react"
import { Navigate, useParams } from "react-router-dom"
import { Skeleton } from "@/components/ui/skeleton"
import { TopBar } from "@/components/TopBar"
import { ErrorNotice } from "@/components/ErrorNotice"
import { LanguageBreakdown } from "@/components/LanguageBreakdown"
import { BackupButton } from "@/components/BackupButton"
import { GoogleDriveBackupButton } from "@/components/GoogleDriveBackupButton"
import { useCredential } from "@/hooks/useCredential"
import { classifyRepoFetchError, describeRepoFetchError } from "@/lib/github"
import { useRepo, useRepos } from "@/lib/repos"
import { useRepoLanguages } from "@/lib/repoLanguages"
import { buildLanguageColorMap } from "@/lib/languageColors"
import { formatRecency } from "@/lib/time"

export default function RepoDetail() {
  const { owner = "", name = "" } = useParams<{ owner: string; name: string }>()
  const { credential, clear } = useCredential()

  const repoQuery = useRepo(credential?.value, owner, name)
  const languagesQuery = useRepoLanguages(credential?.value, owner, name)
  const reposQuery = useRepos(credential?.value)

  const languageColorMap = useMemo(
    () => buildLanguageColorMap(reposQuery.data ?? []),
    [reposQuery.data]
  )

  if (!credential) {
    return <Navigate to="/app" replace />
  }

  return (
    <div>
      <TopBar onDisconnect={clear} />
      <main className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
        {repoQuery.isPending && <RepoDetailSkeleton />}

        {repoQuery.isError && (
          <ErrorNotice
            message={describeRepoFetchError(classifyRepoFetchError(repoQuery.error), "this repo")}
            onRetry={() => repoQuery.refetch()}
          />
        )}

        {repoQuery.isSuccess && (
          <>
            <div>
              <h1 className="font-mono text-xl">{repoQuery.data.name}</h1>
              {repoQuery.data.description && (
                <p className="mt-2 text-base text-muted-foreground">
                  {repoQuery.data.description}
                </p>
              )}
            </div>

            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm sm:grid-cols-4">
              <div>
                <dt className="text-muted-foreground">Created</dt>
                <dd>{new Date(repoQuery.data.createdAt).toLocaleDateString()}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Latest activity</dt>
                <dd>{formatRecency(repoQuery.data.pushedAt)}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Open issues</dt>
                <dd>{repoQuery.data.openIssuesCount}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Site listed</dt>
                <dd>
                  {repoQuery.data.hasSiteListed ? (
                    <a
                      href={repoQuery.data.homepageUrl ?? undefined}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="text-primary underline-offset-4 hover:underline"
                    >
                      Site listed
                    </a>
                  ) : (
                    "No site listed"
                  )}
                </dd>
              </div>
            </dl>

            <div className="space-y-3">
              <h2 className="text-sm font-medium text-muted-foreground">Backup</h2>
              <BackupButton
                owner={owner}
                repo={repoQuery.data.name}
                branch={repoQuery.data.defaultBranch}
                isPrivate={repoQuery.data.isPrivate}
              />
              <GoogleDriveBackupButton
                token={credential.value}
                owner={owner}
                repo={repoQuery.data.name}
                branch={repoQuery.data.defaultBranch}
              />
            </div>

            <div>
              <h2 className="mb-2 text-sm font-medium text-muted-foreground">
                Language breakdown
              </h2>
              {languagesQuery.isPending && <Skeleton className="h-2 w-full rounded-full" />}
              {languagesQuery.isError && (
                <ErrorNotice
                  message={describeRepoFetchError(
                    classifyRepoFetchError(languagesQuery.error),
                    "the language breakdown"
                  )}
                  onRetry={() => languagesQuery.refetch()}
                />
              )}
              {languagesQuery.isSuccess && (
                <LanguageBreakdown entries={languagesQuery.data} colorMap={languageColorMap} />
              )}
            </div>
          </>
        )}
      </main>
    </div>
  )
}

function RepoDetailSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-6 w-1/3" />
        <Skeleton className="h-4 w-2/3" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-full" />
        ))}
      </div>
      <Skeleton className="h-2 w-full rounded-full" />
    </div>
  )
}
