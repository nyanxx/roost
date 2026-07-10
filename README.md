# Roost

Roost is a personal GitHub repo catalog and manual backup tool. It gathers every repo across your GitHub account into one filterable view, gives each one a fuller detail page, and lets you back a repo up to your local disk or Google Drive, all without a login, an account, or a backend of any kind.

Live at [roost-ewa.pages.dev](https://roost-ewa.pages.dev).

## How it works

Roost is bring-your-own-key (BYOK). There's no sign-up:

1. Paste in a GitHub personal access token. It's scoped as narrowly as you like (see the [token setup guide](docs/github-token-guide.md)) and stored only in your browser's `localStorage`.
2. Roost fetches your repos directly from GitHub's API and renders them as a filterable card catalog: name, description, primary language, whether a site is listed, and last activity.
3. Click into a repo for the full picture: language breakdown, created date, latest activity, open issue count, and site-listed status.
4. Trigger a backup. Public repos download straight to disk via GitHub's own archive endpoint. Any repo (public or private) can be zipped client-side and pushed to your own Google Drive.

Every API call goes straight from your browser to GitHub, Google, or (eventually) Microsoft. Nothing passes through a server this project runs, and no token is ever stored anywhere but your own browser.

## Status

v1 (catalog, repo detail, local backup, public site) is built and deployed. Google Drive backup is live; OneDrive backup is designed but paused. See [Feature Priority](#feature-priority) below for what's shipped versus deferred.

### Feature priority

**Shipped**
- BYOK GitHub token entry, persisted client-side
- Repo catalog with fork/archived filtering
- Repo detail page (language breakdown, activity, issues, site-listed status)
- Manual backup to local disk (public repos)
- Manual backup to Google Drive (any repo, via a client-side zip)
- Public site: landing page, privacy policy, terms, setup guide, 404

**Deferred (v2)**
- OneDrive backup (paused partway through, resumable)
- Catalog filters by language / site-listed status
- Collaborators list on the repo detail page

**Backlog**
- Profile/stats view (aggregate language stats across the whole catalog)
- Local caching of fetched repo data
- Exact commit counts per repo

## Tech stack

Vite, React 19, TypeScript, React Router v7, Tailwind v4, shadcn/ui (Base UI primitives), TanStack Query, `@octokit/rest`, Zod, Google Identity Services, `fflate`, Cloudflare Pages, Vitest + Testing Library.

## Getting started

```bash
pnpm install
pnpm dev
```

This is only for running Roost yourself from a clone. Using the [live site](https://roost-ewa.pages.dev) needs no setup at all, Google Drive backup there just prompts you to pick a Google account and grant access.

A local dev instance needs its own Google Cloud OAuth client for Drive backup to work, since `.env` is gitignored and isn't part of the clone. See [`docs/google-drive-oauth-setup.md`](docs/google-drive-oauth-setup.md), then add the resulting client ID to a `.env` file at the project root:

```
VITE_GOOGLE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com
```

Other scripts:

```bash
pnpm build   # typecheck + production build
pnpm test    # run the test suite
pnpm lint    # eslint
pnpm deploy  # build + wrangler pages deploy
```

## Privacy and security

Roost has no backend and no database. Your GitHub token lives only in your browser's `localStorage`; a Google Drive OAuth token, if you connect one, lives only in memory for the current session. Neither is ever transmitted to any server Roost runs. See the in-app Privacy Policy for the full statement.

Because tokens are stored client-side, scope them narrowly: a fine-grained GitHub token with read-only Contents access is enough for Roost to work, and is safer than a broad classic token. The setup guide above walks through this.

## License

MIT, see [LICENSE](LICENSE).
