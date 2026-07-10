import { Link } from "react-router-dom"

export default function Help() {
  return (
    <div className="mx-auto max-w-2xl space-y-10 px-4 py-16 sm:px-6">
      <div>
        <h1 className="text-2xl font-medium">Setup Guide</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Step-by-step instructions for whichever step you're stuck on. Once you're unblocked, head
          back to the{" "}
          <Link to="/app" className="text-primary underline-offset-4 hover:underline">
            Catalog
          </Link>
          .
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Create a GitHub token</h2>
        <p className="text-sm text-muted-foreground">
          Roost recommends a fine-grained token, scoped narrowly instead of granting broad account
          access.
        </p>
        <ol className="list-decimal space-y-2 pl-5 text-base">
          <li>
            Go to GitHub's{" "}
            <a
              href="https://github.com/settings/personal-access-tokens/new"
              className="text-primary underline-offset-4 hover:underline"
            >
              fine-grained token creation page
            </a>{" "}
            (sign in first if needed).
          </li>
          <li>Give it a name (e.g. <code className="font-mono text-sm">roost</code>) and an expiration. 90 days is a reasonable default.</li>
          <li>
            Under <strong>Repository access</strong>, choose <strong>All repositories</strong>, or
            select specific ones if you'd rather.
          </li>
          <li>
            Under <strong>Permissions → Repository permissions</strong>, set <strong>Contents</strong>{" "}
            to <strong>Read-only</strong>. <strong>Metadata</strong> is set to Read-only
            automatically, and that's required and can't be turned off. Leave everything else at{" "}
            <strong>No access</strong>.
          </li>
          <li>Generate the token and copy it immediately. GitHub only shows it once.</li>
          <li>Paste it into Roost's token field on the Catalog page.</li>
        </ol>
        <p className="text-sm text-muted-foreground">
          If Roost says the token doesn't have access to your repos, the usual cause is{" "}
          <strong>Contents</strong> not being set to at least Read-only, or the repo you're viewing
          not being included under <strong>Repository access</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium">Connect Google Drive</h2>
        <p className="text-sm text-muted-foreground">
          No separate setup on your end. This happens the first time you back up a repo to Drive.
        </p>
        <ol className="list-decimal space-y-2 pl-5 text-base">
          <li>On a repo's detail page, click <strong>Back up to Google Drive</strong>.</li>
          <li>
            A dialog explains what access Roost is requesting. Click <strong>Continue</strong>.
          </li>
          <li>
            Sign in with the Google account you want to back up to, and approve the requested
            permission. You may see a "Google hasn't verified this app" warning first. That's
            expected while this is a small, unverified project. Click{" "}
            <strong>Advanced → Go to Roost (unsafe)</strong> to proceed.
          </li>
          <li>
            Roost creates a "Roost Backups" folder in your Drive (reused for future backups) and
            uploads the zip there.
          </li>
        </ol>
        <p className="text-sm text-muted-foreground">
          Roost only ever requests the <code className="font-mono text-sm">drive.file</code> scope:
          access to files it creates itself, never your whole Drive.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-lg font-medium">Connect OneDrive</h2>
        <p className="text-sm text-muted-foreground">
          Not available yet. OneDrive backup is planned but paused for now. This section will be
          filled in once it ships.
        </p>
      </section>
    </div>
  )
}
