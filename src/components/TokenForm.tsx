import { useState, type FormEvent } from "react"
import { Eye, EyeOff } from "lucide-react"
import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { TokenValidationResult } from "@/lib/github"

type ValidationFailure = Extract<TokenValidationResult, { ok: false }>["reason"]

const ERROR_COPY: Record<ValidationFailure, string> = {
  "invalid-token": "That token isn't valid. Check it was copied correctly.",
  "insufficient-scope": "This token doesn't have access to your repos.",
  network: "Couldn't reach GitHub. Check your connection and try again.",
}

interface TokenFormProps {
  onSubmit: (token: string) => Promise<TokenValidationResult>
}

export function TokenForm({ onSubmit }: TokenFormProps) {
  const [token, setToken] = useState("")
  const [visible, setVisible] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!token || pending) return
    setPending(true)
    setError(null)
    const result = await onSubmit(token)
    setPending(false)
    if (!result.ok) {
      setError(ERROR_COPY[result.reason])
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="github-token">GitHub personal access token</Label>
        <div className="relative">
          <Input
            id="github-token"
            type={visible ? "text" : "password"}
            value={token}
            onChange={(event) => setToken(event.target.value)}
            autoComplete="off"
            aria-invalid={error ? true : undefined}
            className="pr-9"
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide token" : "Show token"}
            className="absolute inset-y-0 right-0 flex items-center px-2.5 text-muted-foreground hover:text-foreground"
          >
            {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        <p className="text-xs text-muted-foreground">
          Stored only in your browser. Never sent to a server.
        </p>
        <Link
          to="/help"
          className="inline-block text-xs text-primary underline-offset-4 hover:underline"
        >
          How to create one
        </Link>
      </div>
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" disabled={!token || pending}>
        {pending ? "Checking..." : "Continue"}
      </Button>
    </form>
  )
}
