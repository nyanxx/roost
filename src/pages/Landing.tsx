import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/Logo"

// GitHub repo isn't created/committed yet — uncomment once it exists.
// const GITHUB_REPO_URL = "https://github.com/your-username/roost"
// const GITHUB_ISSUES_URL = `${GITHUB_REPO_URL}/issues`
const CONTACT_EMAIL = "uzi9366@gmail.com"

export default function Landing() {
  return (
    <div className="mx-auto flex min-h-svh max-w-3xl flex-col px-4 py-16 sm:px-6">
      <main className="flex-1 space-y-12">
        <div className="space-y-4 text-center">
          <div className="flex items-center justify-center gap-2 text-primary">
            <Logo className="size-8" />
            <span className="font-mono text-2xl font-medium text-foreground">Roost</span>
          </div>
          <p className="text-lg text-muted-foreground">Where your repos come home to.</p>
          <p className="mx-auto max-w-xl text-base text-foreground">
            A calm, quietly technical place to see everything you've built on GitHub, and know
            it's safe, without giving up your keys to get it.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button render={<Link to="/app" />}>Open App</Button>
            {/* Uncomment once the GitHub repo exists:
            <Button variant="outline" render={<a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer" />}>
              View on GitHub
            </Button>
            */}
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">What it does</h2>
          <p className="text-base">
            Roost gathers every repo in your GitHub account into one filterable catalog (language,
            activity, whether it lists a live site) instead of GitHub's flat list. From there, back
            up any repo to your own device or Google Drive whenever you want, without relying on
            GitHub staying available forever.
          </p>
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">How it works</h2>
          <ol className="list-decimal space-y-2 pl-5 text-base">
            <li>Paste a GitHub personal access token, stored only in your browser.</li>
            <li>Browse your repos as a filterable catalog.</li>
            <li>Back up any repo to local disk or Google Drive, on demand.</li>
          </ol>
          <p className="text-sm text-muted-foreground">
            Your token. Your browser. Nothing else touches it. There's no account to create and no
            server run by this project ever sees your credentials. See the{" "}
            <Link to="/privacy" className="text-primary underline-offset-4 hover:underline">
              Privacy Policy
            </Link>{" "}
            for the full detail.
          </p>
        </div>
      </main>

      <footer className="mt-16 space-y-3 border-t border-border pt-6 text-sm text-muted-foreground">
        <div className="flex flex-wrap gap-4">
          <Link to="/privacy" className="hover:text-foreground">
            Privacy Policy
          </Link>
          <Link to="/terms" className="hover:text-foreground">
            Terms and Conditions
          </Link>
          <Link to="/help" className="hover:text-foreground">
            Setup Guide
          </Link>
        </div>
        <div>
          <span className="font-medium text-foreground">Contact: </span>
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-foreground">
            {CONTACT_EMAIL}
          </a>
          {/* Uncomment once the GitHub repo exists:
          {" "}or{" "}
          <a href={GITHUB_ISSUES_URL} className="hover:text-foreground">
            open an issue on GitHub
          </a>
          */}
          .
        </div>
      </footer>
    </div>
  )
}
