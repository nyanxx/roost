import { describe, expect, it } from "vitest"
import { buildArchiveUrl, buildGithubWebArchiveUrl } from "./backup"

describe("buildArchiveUrl", () => {
  it("constructs the correct codeload archive URL for a given owner/repo/branch", () => {
    expect(buildArchiveUrl("octocat", "hello-world", "main")).toBe(
      "https://codeload.github.com/octocat/hello-world/zip/refs/heads/main"
    )
  })

  it("handles branch names containing slashes", () => {
    expect(buildArchiveUrl("octocat", "hello-world", "feature/x")).toBe(
      "https://codeload.github.com/octocat/hello-world/zip/refs/heads/feature/x"
    )
  })
})

describe("buildGithubWebArchiveUrl", () => {
  it("constructs the github.com archive fallback URL", () => {
    expect(buildGithubWebArchiveUrl("octocat", "hello-world", "main")).toBe(
      "https://github.com/octocat/hello-world/archive/refs/heads/main.zip"
    )
  })
})
