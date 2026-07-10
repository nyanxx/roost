export type CredentialProvider = "github" | "google-drive" | "onedrive"

export interface Credential {
  provider: CredentialProvider
  value: string
  scopes: string[]
  createdAt: number
}

const STORAGE_PREFIX = "roost:credential:"

function storageKey(provider: CredentialProvider): string {
  return `${STORAGE_PREFIX}${provider}`
}

export function getCredential(provider: CredentialProvider): Credential | undefined {
  const raw = localStorage.getItem(storageKey(provider))
  if (!raw) return undefined
  try {
    return JSON.parse(raw) as Credential
  } catch {
    return undefined
  }
}

export function setCredential(credential: Credential): void {
  localStorage.setItem(storageKey(credential.provider), JSON.stringify(credential))
}

export function removeCredential(provider: CredentialProvider): void {
  localStorage.removeItem(storageKey(provider))
}
