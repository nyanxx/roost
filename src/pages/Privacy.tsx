import { Link } from "react-router-dom"

export default function Privacy() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-16 sm:px-6">
      <div>
        <h1 className="text-2xl font-medium">Privacy Policy</h1>
        <p className="mt-1 text-sm text-muted-foreground">Last updated 2026-07-10.</p>
      </div>

      <div className="space-y-4 text-base">
        <p>
          Roost has no backend. There is no server run by this project that stores, sees, or
          processes your data. Everything described below happens entirely in your browser.
        </p>

        <section className="space-y-2">
          <h2 className="text-lg font-medium">What stays on your device</h2>
          <p>
            Your GitHub personal access token, and, if you connect Google Drive, the OAuth access
            token Google issues for that session, are stored only in your browser's local storage
            (or, for the Google Drive token, only in memory for the current page session; it's
            never written to disk). Nothing here is ever transmitted to a server this project
            operates, because no such server exists.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-medium">What goes where</h2>
          <p>
            Your browser talks directly to GitHub's API using your token, and, if you use Google
            Drive backup, directly to Google's APIs using the access token you grant. Neither of
            those requests passes through any server operated by this project. Your browser is the
            only intermediary.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-medium">What this means practically</h2>
          <ul className="list-disc space-y-1 pl-5">
            <li>Clearing your browser's site data for Roost removes your stored token entirely.</li>
            <li>Using Roost on a different device or browser requires entering your token again there, since nothing syncs and nothing is stored anywhere but your browser.</li>
            <li>
              Your token is stored unencrypted in local storage. Use a fine-grained,
              read-only-scoped token (see the{" "}
              <Link to="/help" className="text-primary underline-offset-4 hover:underline">
                Setup Guide
              </Link>
              ) so that even in the event of a browser-based attack (e.g. a malicious script from
              an unrelated compromised dependency), the blast radius is limited.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-medium">Third parties</h2>
          <p>
            Roost itself collects nothing: no analytics, no tracking scripts. The only outside
            parties involved are the ones you explicitly connect to: GitHub, and, if you choose to
            use it, Google Drive. Their use of your data is governed by their own privacy policies,
            not this one.
          </p>
        </section>
      </div>

      <Link to="/" className="inline-block text-primary underline-offset-4 hover:underline">
        Back to Landing
      </Link>
    </div>
  )
}
