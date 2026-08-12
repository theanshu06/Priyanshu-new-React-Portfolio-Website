# Contact form → Sheet + Email setup

## 1. Add the script to your Sheet
1. Open your Sheet: https://docs.google.com/spreadsheets/d/1q6B4cui47UaOgB8-Gskpuk_4zbFx6h9pvcgpDl_4bMk/edit
2. Extensions → Apps Script
3. Delete the placeholder code, paste in `Code.gs` from this folder
4. Save (Ctrl+S)

## 2. Deploy as a Web App
1. In the Apps Script editor: Deploy → New deployment
2. Select type: **Web app**
3. "Execute as": Me · "Who has access": Anyone
4. Click Deploy, authorize when prompted (it's your own script, on your own account)
5. Copy the Web App URL it gives you

## 3. Wire it into the site
Open `src/components/Contact.jsx` and replace:
```
const SHEET_ENDPOINT = 'PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE';
```
with the URL from step 2.

That's it — form submissions will append a row to your Sheet and email theanshu415@gmail.com.

Note: if you ever edit `Code.gs` after the first deploy, you need to create a
**new deployment version** (Deploy → Manage deployments → edit → new version)
for the changes to take effect on the live URL.

## Adding WhatsApp back later
The WhatsApp step (via CallMeBot) was removed for now. If you want it back, say so
and it'll be re-added to `Code.gs` — it just needs one WhatsApp message from your
phone to activate a free API key, nothing more to install.
