import { describe, expect, it, vi } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router-dom"
import { TokenForm } from "./TokenForm"

function renderForm(onSubmit = vi.fn().mockResolvedValue({ ok: true, login: "octocat" })) {
  render(
    <MemoryRouter>
      <TokenForm onSubmit={onSubmit} />
    </MemoryRouter>
  )
  return { onSubmit }
}

describe("TokenForm", () => {
  it("renders masked by default", () => {
    renderForm()
    expect(screen.getByLabelText(/GitHub personal access token/i)).toHaveAttribute(
      "type",
      "password"
    )
  })

  it("unmasks the token when the visibility toggle is clicked", async () => {
    renderForm()
    const user = userEvent.setup()

    await user.click(screen.getByRole("button", { name: /show token/i }))

    expect(screen.getByLabelText(/GitHub personal access token/i)).toHaveAttribute("type", "text")
  })

  it("calls onSubmit with the raw token value", async () => {
    const { onSubmit } = renderForm()
    const user = userEvent.setup()

    await user.type(screen.getByLabelText(/GitHub personal access token/i), "ghp_abc123")
    await user.click(screen.getByRole("button", { name: /continue/i }))

    expect(onSubmit).toHaveBeenCalledWith("ghp_abc123")
  })

  it("shows plain-language copy when the token is invalid", async () => {
    const onSubmit = vi.fn().mockResolvedValue({ ok: false, reason: "invalid-token" })
    renderForm(onSubmit)
    const user = userEvent.setup()

    await user.type(screen.getByLabelText(/GitHub personal access token/i), "bad-token")
    await user.click(screen.getByRole("button", { name: /continue/i }))

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(/isn't valid/i)
    )
  })

  it("shows plain-language copy when the token lacks repo scope", async () => {
    const onSubmit = vi.fn().mockResolvedValue({ ok: false, reason: "insufficient-scope" })
    renderForm(onSubmit)
    const user = userEvent.setup()

    await user.type(screen.getByLabelText(/GitHub personal access token/i), "narrow-token")
    await user.click(screen.getByRole("button", { name: /continue/i }))

    await waitFor(() =>
      expect(screen.getByRole("alert")).toHaveTextContent(/doesn't have access to your repos/i)
    )
  })
})
