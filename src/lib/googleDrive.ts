declare global {
  interface Window {
    google?: {
      accounts: {
        oauth2: {
          initTokenClient: (config: {
            client_id: string
            scope: string
            callback: (response: { access_token?: string; expires_in?: number; error?: string }) => void
          }) => { requestAccessToken: () => void }
        }
      }
    }
  }
}

export const DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file"
const BACKUP_FOLDER_NAME = "Roost Backups"

let gisLoadPromise: Promise<void> | null = null

function loadGoogleIdentityServices(): Promise<void> {
  if (window.google?.accounts?.oauth2) return Promise.resolve()
  if (gisLoadPromise) return gisLoadPromise

  gisLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script")
    script.src = "https://accounts.google.com/gsi/client"
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error("Couldn't load Google's sign-in script."))
    document.body.appendChild(script)
  })
  return gisLoadPromise
}

let cachedToken: { value: string; expiresAt: number } | null = null

/**
 * GIS's token-client flow has no refresh token in a pure client-only app, so
 * the access token is cached in memory only (never persisted) and re-requested
 * — with a real consent popup — once it expires or the page reloads.
 */
export async function requestDriveAccessToken(clientId: string): Promise<string> {
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.value
  }

  await loadGoogleIdentityServices()

  return new Promise((resolve, reject) => {
    const client = window.google!.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: DRIVE_SCOPE,
      callback: (response) => {
        if (response.error || !response.access_token) {
          reject(new Error(response.error ?? "Google didn't return an access token."))
          return
        }
        cachedToken = {
          value: response.access_token,
          expiresAt: Date.now() + (Number(response.expires_in ?? 3600) - 60) * 1000,
        }
        resolve(response.access_token)
      },
    })
    client.requestAccessToken()
  })
}

export async function findOrCreateBackupFolder(accessToken: string): Promise<string> {
  const query = encodeURIComponent(
    `name = '${BACKUP_FOLDER_NAME}' and mimeType = 'application/vnd.google-apps.folder' and trashed = false`
  )
  const searchRes = await fetch(
    `https://www.googleapis.com/drive/v3/files?q=${query}&fields=files(id,name)`,
    { headers: { Authorization: `Bearer ${accessToken}` } }
  )
  const searchData = await searchRes.json()
  if (!searchRes.ok) throw new Error(searchData.error?.message ?? "Couldn't search Google Drive.")
  if (searchData.files?.length > 0) return searchData.files[0].id

  const createRes = await fetch("https://www.googleapis.com/drive/v3/files", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name: BACKUP_FOLDER_NAME, mimeType: "application/vnd.google-apps.folder" }),
  })
  const createData = await createRes.json()
  if (!createRes.ok) throw new Error(createData.error?.message ?? "Couldn't create the Drive backup folder.")
  return createData.id
}

export async function uploadFileToDrive(
  accessToken: string,
  folderId: string,
  filename: string,
  bytes: Uint8Array
): Promise<{ id: string; name: string; webViewLink: string }> {
  const boundary = "roost-backup-boundary"
  const metadata = { name: filename, parents: [folderId] }

  const encoder = new TextEncoder()
  const head = encoder.encode(
    `--${boundary}\r\n` +
      `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
      `${JSON.stringify(metadata)}\r\n` +
      `--${boundary}\r\n` +
      `Content-Type: application/zip\r\n\r\n`
  )
  const tail = encoder.encode(`\r\n--${boundary}--`)

  const body = new Blob([head, new Uint8Array(bytes), tail], {
    type: `multipart/related; boundary=${boundary}`,
  })

  const res = await fetch(
    "https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": `multipart/related; boundary=${boundary}`,
      },
      body,
    }
  )
  const data = await res.json()
  if (!res.ok) throw new Error(data.error?.message ?? "Couldn't upload the backup to Google Drive.")
  return data
}
