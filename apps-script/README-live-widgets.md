# Live "Now Playing" (Spotify) + "Currently Watching" (Trakt) setup

This uses the same Apps Script project as your contact form (`Code.gs`), so if you've
already deployed that, you're reusing the same Web App URL — just re-deploy after
pasting the updated `Code.gs`.

## Part A — Spotify "Now Playing"

### A1. Create a Spotify app
1. Go to https://developer.spotify.com/dashboard and log in with your Spotify account
2. Click **Create app**
3. App name/description: anything
4. Redirect URI: paste your Apps Script Web App URL + `?action=spotify_callback`
   (e.g. `https://script.google.com/macros/s/AKfycb.../exec?action=spotify_callback`)
5. Check the box for **Web API**, save
6. Open the app, click **Settings**, copy the **Client ID** and **Client Secret**

### A2. Store your credentials in Apps Script
1. In the Apps Script editor: **Project Settings** (gear icon on the left) → **Script Properties**
2. Add two properties:
   - `SPOTIFY_CLIENT_ID` = your client ID
   - `SPOTIFY_CLIENT_SECRET` = your client secret

### A3. One-time authorization
1. Deploy the script as a Web App (Deploy → New deployment / Manage deployments if already deployed)
2. Visit in your browser: `<your web app url>?action=spotify_auth`
3. Click the link, log into Spotify, approve access
4. You should see "Spotify connected!" — that's it, a refresh token is now stored

## Part B — Trakt "Currently Watching"

### B1. Create a Trakt app
1. Go to https://trakt.tv/oauth/applications (create a free Trakt account first if needed)
2. Click **New Application**
3. Name: anything
4. Redirect URI: your Web App URL + `?action=trakt_callback`
5. Save, then copy the **Client ID** and **Client Secret**

### B2. Store your credentials
Same as Spotify — **Project Settings → Script Properties**, add:
   - `TRAKT_CLIENT_ID` = your client ID
   - `TRAKT_CLIENT_SECRET` = your client secret

### B3. One-time authorization
1. Visit `<your web app url>?action=trakt_auth`
2. Click through, log in, approve
3. "Trakt connected!" means it worked

### B4. Actually marking things as "watching" on Trakt
Trakt only knows what you're watching if something tells it — it doesn't scan your
screen. The common way: install the free **Trakt** app on your phone/TV, or use a
plugin like **Trakt for VLC / Plex / Kodi / Netflix (via browser extension)** that
auto-"scrobbles" what you're playing. Without one of those connected, `isWatching`
will just come back `false`, which the site handles gracefully (see below).

## Part C — Wire it into the site
Open `src/components/NowPlaying.jsx` and set:
```js
const ENDPOINT = 'PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
```
(same URL as the contact form, just without any `?action=` suffix — the component
adds that itself).

## Notes
- The widget polls every 30 seconds — Spotify/Trakt data isn't pushed instantly, just refreshed periodically.
- If nothing is playing/watching, the widget shows a quiet "not listening/watching right now" state instead of breaking.
- Remember: any time you edit `Code.gs`, you must create a **new deployment version**
  (Deploy → Manage deployments → edit → new version) for changes to take effect.
