
# Setting Up Google Cloud OAuth for Roost's Google Drive Backup

Google Drive backup needs a Google Cloud project with the Drive API enabled and an OAuth Client ID scoped to `drive.file`. Roost only ever asks for `drive.file`, the narrowest Drive scope Google offers, which grants access only to files Roost itself creates (or that you explicitly open via a picker), never your whole Drive. That's a deliberate least-privilege choice, consistent with the rest of the app's BYOK philosophy.

This is a one-time setup step you do yourself in Google's console.

---

## Step 1: Create a Google Cloud project

1. Go to **console.cloud.google.com**. Sign in with whichever Google account you want to own this project (can be your personal account; no billing is required for what Roost uses).
2. Top left, click the project dropdown → **New Project**.
3. **Project name**: something recognizable, e.g. `roost`. Leave organization/location as default unless you have a reason to change it.
4. Click **Create**, then make sure the new project is selected in the top dropdown before continuing.

---

## Step 2: Enable the Google Drive API

1. In the left sidebar (or search bar at top), go to **APIs & Services** → **Library**.
2. Search for **Google Drive API**.
3. Click it, then click **Enable**.

---

## Step 3: Configure the OAuth consent screen

This is the screen your Google account (and later, anyone else using Roost) sees when granting Drive access.

1. **APIs & Services** → **OAuth consent screen**.
2. **User type**: choose **External** (this is a personal project, not a Google Workspace org) → **Create**.
3. Fill in the required fields:
   - **App name**: `Roost`
   - **User support email**: your email
   - **App logo**: optional, skip for now
   - **Developer contact email**: your email
4. **Scopes** step: click **Add or remove scopes**, search for `drive.file`, check `https://www.googleapis.com/auth/drive.file`, save.
5. **Test users** step: add your own Google account email (and any other Google accounts you want able to test this before it's verified). While the app is in **Testing** publish status, only emails on this list can complete the consent flow.
6. Save through to the summary and finish.

> Your app will stay in **Testing** status for the prototype and early development. That's fine and expected for this stage. Anyone signing in (including you) will see a "Google hasn't verified this app" interstitial; click **Advanced** → **Go to Roost (unsafe)** to proceed. That warning stays regardless of publish status: it only goes away after Google's formal verification review, a separate, later step not needed at this project's scale.
>
> **Once deployed publicly**, switch **Publishing status** from Testing to **Production**: Testing hard-blocks anyone not on the Test users list above, which defeats the point of a publicly hosted BYOK tool. Production (still unverified) lets any Google account attempt Drive backup, at the cost of nothing worse than the same warning already shown in Testing. Requires the consent screen's **Application home page** and **Application privacy policy link** fields to be filled in first (use the deployed URL and its `/privacy` page). A 100-total-user cap applies to unverified apps requesting sensitive scopes like `drive.file` in Production, a non-issue at this project's scale.

---

## Step 4: Create the OAuth 2.0 Client ID

1. **APIs & Services** → **Credentials**.
2. **Create Credentials** → **OAuth client ID**.
3. **Application type**: **Web application**.
4. **Name**: e.g. `roost-web`.
5. **Authorized JavaScript origins**: add
   - `http://localhost:5173` (Vite's dev server)
   - your production URL once you have one (e.g. `https://roost.pages.dev`); you can add this later and re-save.
6. Leave **Authorized redirect URIs** empty. The flow Roost uses (Google Identity Services' token client, a popup-based flow) doesn't redirect back to a URL, so this field isn't needed.
7. Click **Create**. Copy the **Client ID** shown (looks like `xxxxxxxxxx-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.apps.googleusercontent.com`). You won't need the client secret: that's only for server-side flows, and Roost has no server.

---

## Step 5: Add the Client ID to Roost's `.env`

Add this line to the `.env` file at the project root (already gitignored):

```
VITE_GOOGLE_CLIENT_ID=your-client-id-here.apps.googleusercontent.com
```

Restart the dev server after adding it so Vite picks up the new env var.

---

## What happens next

Open Roost and try backing up a repo to Google Drive. The first time, you'll see a Google account picker and a consent screen for the `drive.file` scope; approve it and the backup uploads to a "Roost Backups" folder in that Drive account.
