# My Bible Journal — Personal Edition

This is a mobile-first Progressive Web App (PWA) starter project.

## Included
- Daily reflection and reading prompts
- Journal entries stored in the browser on this device
- Prayer requests, answered-prayer marking and praise notes
- Bible study notes and introductory Hebrew/Greek word cards
- Beginner fasting and prayer pathway
- Six colour themes
- JSON export and restore
- Basic offline app shell via service worker

## Important limitations
- This starter does **not** include the full Amplified Bible text. Use a licensed AMP source or an authorised Bible API/provider and follow its display, attribution and usage rules before adding the text.
- The original-language cards are introductory glosses, not a substitute for lexicons, grammar, or contextual exegesis. The app's next content phase should add carefully sourced entries with Strong's identifiers, morphology, pronunciation and contextual usage.
- Data is stored locally in the browser's localStorage. It is not encrypted, synced, or backed up automatically. Export backups regularly. Clearing browser data or changing devices can remove entries.
- The app has no login, cloud database, or multi-device sync yet.

## Run locally
For a quick preview, open `index.html` in a browser. Some PWA features require HTTPS or localhost.

## Install on Android
1. Publish this folder to a static hosting service that provides HTTPS (for example, a private GitHub Pages or other HTTPS host).
2. Open the hosted URL in Chrome on Android.
3. Use Chrome's menu and choose **Install app** or **Add to Home screen**.
4. Keep the URL private if you want this to remain a personal app. Do not publish private journal entries; they remain in your browser storage.

## Next production steps
1. Choose an authorised AMP text provider/licence.
2. Add a secure backend, user authentication and encrypted transport for cross-device sync.
3. Add an optional app lock and a clear privacy policy before sharing with anyone.
4. Build the complete book-by-book Bible curriculum and properly referenced Greek/Hebrew word studies.
5. Test backups, restore, offline use and accessibility on the target Android device.
