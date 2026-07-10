import { useQuery } from "@tanstack/react-query"
import { createOctokit } from "@/lib/github"

export interface RepoSummary {
  id: number
  owner: string
  name: string
  description: string | null
  isFork: boolean
  isArchived: boolean
  htmlUrl: string
  homepageUrl: string | null
  hasSiteListed: boolean
  language: string | null
  createdAt: string
  pushedAt: string
  openIssuesCount: number
  defaultBranch: string
  isPrivate: boolean
}

interface RawRepo {
  id: number
  name: string
  owner: { login: string } | null
  description: string | null
  fork: boolean
  archived?: boolean
  html_url: string
  homepage: string | null
  language: string | null
  created_at: string | null
  pushed_at: string | null
  open_issues_count?: number
  default_branch?: string
  private?: boolean
}

export function toRepoSummary(raw: RawRepo): RepoSummary {
  return {
    id: raw.id,
    owner: raw.owner?.login ?? "",
    name: raw.name,
    description: raw.description,
    isFork: raw.fork,
    isArchived: raw.archived ?? false,
    htmlUrl: raw.html_url,
    homepageUrl: raw.homepage,
    hasSiteListed: Boolean(raw.homepage),
    language: raw.language,
    createdAt: raw.created_at ?? "",
    pushedAt: raw.pushed_at ?? "",
    openIssuesCount: raw.open_issues_count ?? 0,
    defaultBranch: raw.default_branch ?? "main",
    isPrivate: raw.private ?? false,
  }
}

export function useRepos(token: string | undefined) {
  return useQuery<RepoSummary[]>({
    queryKey: ["repos", token],
    queryFn: async () => {
      const octokit = createOctokit(token!)
      const raw = await octokit.paginate(octokit.rest.repos.listForAuthenticatedUser, {
        per_page: 100,
        sort: "pushed",
        direction: "desc",
      })
      return raw.map(toRepoSummary)
    },
    enabled: Boolean(token),
    retry: false,
  })
}

export function useRepo(token: string | undefined, owner: string, name: string) {
  return useQuery<RepoSummary>({
    queryKey: ["repo", owner, name, token],
    queryFn: async () => {
      const octokit = createOctokit(token!)
      const { data } = await octokit.rest.repos.get({ owner, repo: name })
      return toRepoSummary(data)
    },
    enabled: Boolean(token) && Boolean(owner) && Boolean(name),
    retry: false,
  })
}
