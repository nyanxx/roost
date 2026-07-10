import { Link } from "react-router-dom"
import { cn } from "@/lib/utils"
import { formatRecency } from "@/lib/time"
import { languageBadgeClass, languageBarClass } from "@/lib/languageColors"
import type { RepoSummary } from "@/lib/repos"

interface RepoCardProps {
  repo: RepoSummary
  languageColorMap: Map<string, string>
}

export function RepoCard({ repo, languageColorMap }: RepoCardProps) {
  return (
    <Link
      to={`/app/repo/${repo.owner}/${repo.name}`}
      className="block rounded-lg border border-border bg-card p-4 transition-colors hover:bg-accent"
    >
      <h3 className="truncate font-mono text-lg">{repo.name}</h3>
      {repo.description && (
        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{repo.description}</p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        {repo.language && (
          <span
            className={cn(
              "flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono text-foreground",
              languageBadgeClass(repo.language, languageColorMap)
            )}
          >
            <span
              aria-hidden="true"
              className={cn("size-1.5 rounded-full", languageBarClass(repo.language, languageColorMap))}
            />
            {repo.language}
          </span>
        )}
        <span
          className={cn(
            "rounded-full px-2 py-0.5",
            repo.hasSiteListed
              ? "bg-chart-3/15 text-foreground"
              : "border border-border text-muted-foreground"
          )}
        >
          {repo.hasSiteListed ? "Site listed" : "No site listed"}
        </span>
        <span className="text-muted-foreground">{formatRecency(repo.pushedAt)}</span>
      </div>
    </Link>
  )
}
