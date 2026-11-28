# My Bible Journal — Personal Edition

A mobile-first Progressive Web App (PWA) starter for personal Scripture reading, journaling, prayer, Bible study and a beginner fasting pathway.

## Version 2 update
- Adds standard 192×192 and 512×512 PNG app icons for Android installation.
- Adds PWA `id` and `scope` metadata.
- Updates the service-worker cache so the new files are available offline after the next visit.
- Keeps existing journal, prayer, study, theme and fasting data structure compatible.

## Publish on GitHub Pages
1. Upload the **contents** of this folder to the root of the `my-bible-journal` repository, replacing files with the same names.
2. Confirm `icon-192.png` and `icon-512.png` are uploaded alongside `index.html`.
3. Keep GitHub Pages set to branch `main`, folder `/ (root)`.
4. Open the site in Chrome and refresh. If an old version remains, close the tab, reopen the site, and refresh again so the updated service worker can activate.
5. Open Chrome's menu and look for **Install app**. If Chrome still only offers a shortcut, use **Create shortcut** while we check device/browser install criteria.

## Important privacy and content notes
- Journal entries are stored locally in this browser on this device. They are not encrypted, synced or automatically backed up. Export a backup regularly.
- The starter does not include the full Amplified Bible text. Use an authorised AMP source/provider and follow its licensing and attribution requirements.
- Hebrew and Greek word cards are introductory glosses, not a substitute for lexicons, grammar or contextual study.
- Food fasting is optional and may not be appropriate for everyone. Seek medical advice where relevant; non-food fasts are valid alternatives.
