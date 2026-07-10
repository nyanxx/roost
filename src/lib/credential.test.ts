import { beforeEach, describe, expect, it } from "vitest"
import { getCredential, removeCredential, setCredential } from "./credential"

describe("credential storage", () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it("returns undefined for a missing key", () => {
    expect(getCredential("github")).toBeUndefined()
  })

  it("round-trips a stored credential", () => {
    setCredential({
      provider: "github",
      value: "ghp_test123",
      scopes: ["repo"],
      createdAt: 1234,
    })

    expect(getCredential("github")).toEqual({
      provider: "github",
      value: "ghp_test123",
      scopes: ["repo"],
      createdAt: 1234,
    })
  })

  it("removes a stored credential", () => {
    setCredential({ provider: "github", value: "ghp_test123", scopes: [], createdAt: 1234 })
    removeCredential("github")

    expect(getCredential("github")).toBeUndefined()
  })

  it("keeps providers isolated from each other", () => {
    setCredential({ provider: "github", value: "gh-token", scopes: [], createdAt: 1 })
    setCredential({ provider: "google-drive", value: "gd-token", scopes: [], createdAt: 2 })

    expect(getCredential("github")?.value).toBe("gh-token")
    expect(getCredential("google-drive")?.value).toBe("gd-token")
  })
})
