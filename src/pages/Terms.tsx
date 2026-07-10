import { Link } from "react-router-dom"

// GitHub repo isn't created/committed yet — uncomment once it exists.
// const GITHUB_REPO_URL = "https://github.com/your-username/roost"

export default function Terms() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-16 sm:px-6">
      <div>
        <h1 className="text-2xl font-medium">Terms and Conditions</h1>
        <p className="mt-1 text-sm text-muted-foreground">Last updated 2026-07-10.</p>
      </div>

      <div className="space-y-4 text-base">
        <section className="space-y-2">
          <h2 className="text-lg font-medium">License</h2>
          <p>
            Roost is open source, released under the MIT License. The full license text is in the
            LICENSE file in the repository.
            {/* Uncomment once the GitHub repo exists, and remove the plain "LICENSE" text above:
            <a
              href={`${GITHUB_REPO_URL}/blob/main/LICENSE`}
              className="text-primary underline-offset-4 hover:underline"
            >
              LICENSE
            </a>
            */}{" "}
            In short: you're free to use, copy, modify, and redistribute
            this software, with no warranty.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-medium">Your credentials, your responsibility</h2>
          <p>
            Roost is bring-your-own-key: you supply your own GitHub personal access token, and
            optionally your own Google Drive authorization, directly to the respective provider.
            You are responsible for the scope you grant those tokens, for keeping them safe, and
            for revoking them if they're ever exposed. Roost never has custody of these credentials
            beyond your own browser. See the{" "}
            <Link to="/privacy" className="text-primary underline-offset-4 hover:underline">
              Privacy Policy
            </Link>{" "}
            for detail.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-medium">No warranty</h2>
          <p>
            Roost is provided as-is, with no guarantee of availability, correctness, or fitness for
            any particular purpose. It is a personal tool, offered publicly in case it's useful to
            others, not a commercial service with an uptime or support commitment.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-medium">Third-party services</h2>
          <p>
            Roost connects directly to GitHub's and, optionally, Google's APIs on your behalf,
            using credentials you provide. Your use of those services is governed by their own
            terms, separately from these.
          </p>
        </section>
      </div>

      <Link to="/" className="inline-block text-primary underline-offset-4 hover:underline">
        Back to Landing
      </Link>
    </div>
  )
}
