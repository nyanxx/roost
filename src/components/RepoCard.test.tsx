import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import { RepoCard } from "./RepoCard"
import type { RepoSummary } from "@/lib/repos"

const baseRepo: RepoSummary = {
  id: 1,
  owner: "octocat",
  name: "hello-world",
  description: "A small test repo",
  isFork: false,
  isArchived: false,
  htmlUrl: "https://github.com/octocat/hello-world",
  homepageUrl: null,
  hasSiteListed: false,
  language: "TypeScript",
  createdAt: "2020-01-01T00:00:00Z",
  pushedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  openIssuesCount: 0,
  defaultBranch: "main",
  isPrivate: false,
}

function renderCard(repo: Partial<RepoSummary> = {}) {
  const merged = { ...baseRepo, ...repo }
  render(
    <MemoryRouter>
      <RepoCard repo={merged} languageColorMap={new Map([["TypeScript", "chart-1"]])} />
    </MemoryRouter>
  )
  return merged
}

describe("RepoCard", () => {
  it("renders name, description, language, and recency", () => {
    renderCard()

    expect(screen.getByRole("heading", { name: "hello-world" })).toBeInTheDocument()
    expect(screen.getByText("A small test repo")).toBeInTheDocument()
    expect(screen.getByText("TypeScript")).toBeInTheDocument()
    expect(screen.getByText("3 days ago")).toBeInTheDocument()
  })

  it("truncates long descriptions to 2 lines", () => {
    renderCard({ description: "A".repeat(400) })

    expect(screen.getByText("A".repeat(400))).toHaveClass("line-clamp-2")
  })

  it("shows a site-listed badge when homepageUrl is present", () => {
    renderCard({ hasSiteListed: true, homepageUrl: "https://example.com" })

    expect(screen.getByText("Site listed")).toBeInTheDocument()
    expect(screen.queryByText("No site listed")).not.toBeInTheDocument()
  })

  it("shows a neutral badge when homepageUrl is absent", () => {
    renderCard({ hasSiteListed: false, homepageUrl: null })

    expect(screen.getByText("No site listed")).toBeInTheDocument()
    expect(screen.queryByText("Site listed")).not.toBeInTheDocument()
  })
})
