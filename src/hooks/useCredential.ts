import { useCallback, useState } from "react"
import { getCredential, removeCredential, setCredential, type Credential } from "@/lib/credential"

export function useCredential() {
  const [credential, setCredentialState] = useState<Credential | undefined>(() =>
    getCredential("github")
  )

  const save = useCallback((value: string, scopes: string[] = []) => {
    const next: Credential = { provider: "github", value, scopes, createdAt: Date.now() }
    setCredential(next)
    setCredentialState(next)
  }, [])

  const clear = useCallback(() => {
    removeCredential("github")
    setCredentialState(undefined)
  }, [])

  return { credential, save, clear }
}
