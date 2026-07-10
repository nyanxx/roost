import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { buildGithubWebArchiveUrl, triggerArchiveDownload } from "@/lib/backup"

interface BackupButtonProps {
  owner: string
  repo: string
  branch: string
  isPrivate: boolean
}

export function BackupButton({ owner, repo, branch, isPrivate }: BackupButtonProps) {
  if (isPrivate) {
    return (
      <div className="space-y-1.5 text-sm">
        <p className="text-muted-foreground">
          This repo is private. Roost can't download an authenticated archive directly to local
          disk from the browser, since GitHub's archive endpoint blocks cross-origin requests, and
          that isn't something a client-only app can work around. Google Drive backup below doesn't
          hit that endpoint, so it still works for private repos.
        </p>
        <a
          href={buildGithubWebArchiveUrl(owner, repo, branch)}
          className="text-primary underline-offset-4 hover:underline"
        >
          Download from GitHub instead
        </a>
        <span className="text-muted-foreground"> (works if you're signed into GitHub in this browser).</span>
      </div>
    )
  }

  function handleBackup() {
    triggerArchiveDownload(owner, repo, branch)
    toast.success("Download started.", { duration: 5000 })
  }

  return (
    <div className="space-y-1.5">
      <Button onClick={handleBackup}>Back up to local disk</Button>
      <p className="text-xs text-muted-foreground">
        Downloads a zip via GitHub. OneDrive backup is coming in a future update.
      </p>
    </div>
  )
}
