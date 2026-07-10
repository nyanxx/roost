
# Creating a GitHub Personal Access Token for Roost

Roost is BYOK (bring-your-own-key): there's no login, no account, no backend. Instead, you create a GitHub Personal Access Token (PAT) yourself and paste it into the app. It's stored only in your browser's `localStorage` and used to talk to GitHub's API directly from your device. It is never sent to any server Roost runs.

This guide covers two ways to create one. **Fine-grained tokens are recommended**: they let you scope access down to exactly what Roost needs instead of handing over broad account access.

---

## Option A: Fine-grained personal access token (recommended)

Fine-grained tokens let you limit both *which repos* and *what permissions* a token grants, the closest thing to least-privilege access GitHub offers.

1. Go to **github.com** → click your profile photo (top right) → **Settings**.
2. In the left sidebar, scroll down to **Developer settings** (it's near the bottom, under a divider, easy to miss).
3. Click **Personal access tokens** → **Fine-grained tokens**.
4. Click **Generate new token**.
5. Fill in the form:
   - **Token name**: something you'll recognize later, e.g. `roost`.
   - **Expiration**: GitHub defaults to 30 days. Pick whatever you're comfortable re-generating on; 90 days is a reasonable balance of convenience vs. hygiene. Avoid "No expiration" unless you have a reason to.
   - **Resource owner**: your GitHub account (or an org, if you want Roost to catalog org repos instead of/alongside personal ones).
   - **Repository access**:
     - **All repositories**: simplest, and required if you want Roost's catalog to reflect your full repo list without maintaining this token every time you create a new repo.
     - **Only select repositories**: more restrictive, but you'll need to come back and add new repos to the token later as you create them.
6. Under **Permissions** → **Repository permissions**, set:
   - **Contents**: **Read-only**, needed for the manual backup/download feature (Roost fetches a repo archive via GitHub's own download endpoint).
   - **Metadata**: GitHub sets this to **Read-only** automatically; it's mandatory for almost every read operation (repo list, description, language, activity) and can't be turned off.
   - Leave everything else (Actions, Administration, Issues, Pages, Webhooks, etc.) at **No access**. Roost doesn't use them today.
7. Scroll down and click **Generate token**.
8. Copy the token immediately. GitHub only shows it once. It starts with `github_pat_`.

> If you later see Roost's "This token doesn't have access to your repos" error, the most common cause is **Contents** not being set to at least Read-only, or the repo you're trying to view not being included under **Repository access**.

---

## Option B: Classic personal access token (simpler, broader access)

Classic tokens are all-or-nothing on scope (no per-permission granularity), but they're one screen instead of several, and some people find them easier to reason about.

1. **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)**.
2. Click **Generate new token** → **Generate new token (classic)**.
3. Fill in:
   - **Note**: e.g. `roost`.
   - **Expiration**: same guidance as above, avoid "No expiration."
   - **Select scopes**:
     - If you only want Roost to see **public** repos: check **public_repo**.
     - If you want Roost to see **private** repos too: check the top-level **repo** scope (this also grants write access to repos, which is broader than Roost actually needs; this is the tradeoff for the simpler setup flow).
4. Click **Generate token** and copy it immediately. Classic tokens start with `ghp_`.

---

## Pasting it into Roost

1. Open Roost. If you don't have a token stored yet, you'll see the token entry screen on first load.
2. Paste the token into the field (it's masked by default; click the eye icon to double-check what you pasted).
3. Click **Continue**. Roost makes two lightweight API calls to confirm the token works and can actually read your repos, then stores it locally and takes you into the catalog.

You won't be asked again on this device/browser unless you clear the token yourself (via **Disconnect** in the top bar) or clear your browser's site data.

---

## Keeping it safe

- Treat the token like a password. Anyone with it can access whatever it's scoped to.
- Prefer the shortest expiration you're willing to renew: a leaked 30-day token is a smaller problem than a leaked token with no expiration.
- If a token ever leaks (committed to a repo, pasted somewhere public, etc.), revoke it immediately from **Settings → Developer settings** (either token list has a **Delete**/**Revoke** button) and generate a new one.
- Roost stores the token unencrypted in your browser's `localStorage`. This is a deliberate client-only tradeoff (see the project's Privacy Policy); it's why scoping the token narrowly (Option A) is worth the extra setup steps.

---

## Troubleshooting

| What you see in Roost | What it means | Fix |
|---|---|---|
| "That token isn't valid. Check it was copied correctly." | GitHub rejected the token outright (expired, revoked, or mistyped/truncated during copy-paste). | Generate a new token and re-paste carefully: check for a trailing space or a missed character. |
| "This token doesn't have access to your repos." | The token is valid but can't list repos, usually a fine-grained token missing **Contents** permission, or scoped to the wrong **Resource owner**/repository selection. | Edit the token's permissions (fine-grained tokens can be edited after creation) or generate a new one with the settings from Option A above. |
| "Couldn't load repos. GitHub API rate limit reached, try again in N minutes." | You've hit GitHub's hourly API rate limit (5,000 requests/hour for an authenticated token). Unusual for normal use; most likely from very large repo counts or rapid repeated reloads. | Wait for the time shown; it resets on a rolling hourly window. |
