import { useState } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { CloudConsentDialog } from "@/components/CloudConsentDialog"
import { getCredential, setCredential } from "@/lib/credential"
import { DRIVE_SCOPE, findOrCreateBackupFolder, requestDriveAccessToken, uploadFileToDrive } from "@/lib/googleDrive"
import { buildRepoZip, type ArchiveProgress } from "@/lib/repoArchive"

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID as string | undefined

interface GoogleDriveBackupButtonProps {
  token: string
  owner: string
  repo: string
  branch: string
}

type Status = "idle" | "zipping" | "uploading"

export function GoogleDriveBackupButton({ token, owner, repo, branch }: GoogleDriveBackupButtonProps) {
  const [status, setStatus] = useState<Status>("idle")
  const [progress, setProgress] = useState<ArchiveProgress | null>(null)
  const [showConsent, setShowConsent] = useState(false)

  if (!GOOGLE_CLIENT_ID) return null

  async function runBackup() {
    setStatus("zipping")
    setProgress(null)
    try {
      const accessToken = await requestDriveAccessToken(GOOGLE_CLIENT_ID!)

      // Only the fact that consent was granted before is persisted, not the
      // access token itself — GIS's token-client flow has no refresh token in
      // a client-only app, so the real token stays in memory and expires
      // within the hour regardless of what's stored here.
      setCredential({ provider: "google-drive", value: "connected", scopes: [DRIVE_SCOPE], createdAt: Date.now() })

      const zipBytes = await buildRepoZip(token, owner, repo, branch, setProgress)

      setStatus("uploading")
      const folderId = await findOrCreateBackupFolder(accessToken)
      await uploadFileToDrive(accessToken, folderId, `${repo}-${branch}.zip`, zipBytes)

      toast.success("Backed up to Google Drive.", { duration: 5000 })
    } catch (err) {
      toast.error(
        `Backup to Google Drive failed: ${err instanceof Error ? err.message : "something went wrong"}.`,
        { duration: Infinity }
      )
    } finally {
      setStatus("idle")
      setProgress(null)
    }
  }

  function handleClick() {
    if (getCredential("google-drive")) {
      runBackup()
    } else {
      setShowConsent(true)
    }
  }

  const isBusy = status !== "idle"

  return (
    <div className="space-y-1.5">
      <Button variant="outline" onClick={handleClick} disabled={isBusy}>
        {status === "zipping" &&
          (progress ? `Reading files ${progress.completed}/${progress.total}...` : "Reading files...")}
        {status === "uploading" && "Uploading to Drive..."}
        {status === "idle" && "Back up to Google Drive"}
      </Button>
      <p className="text-xs text-muted-foreground">
        Reads every file in the repo through GitHub's API and zips it in your browser. This can take
        a while for large repos.
      </p>
      <CloudConsentDialog
        open={showConsent}
        destination="Google Drive"
        onCancel={() => setShowConsent(false)}
        onConfirm={() => {
          setShowConsent(false)
          runBackup()
        }}
      />
    </div>
  )
}
