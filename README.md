# Kloere Kapp

A tracker in Luxembourgish for days without alcohol: daily check-in, calendar, year overview, a January challenge, badges, a unit calculator and a breathing exercise. It installs as an app and works offline.

Live (after step 1): <https://dankerschen.github.io/kloere-kapp/>

## 1. GitHub Pages

**Settings → Pages → Build and deployment**: **Deploy from a branch**, branch `main`, folder `/ (root)`, **Save**.

## 2. Sign-in and sync (Firebase)

In <https://console.firebase.google.com>:

1. **Create a project**, then add a **Web app** (`</>`) and copy its config.
2. Paste the config into `firebase-config.js` in place of `null`.
3. **Authentication → Sign-in method**: enable **Google** and **Email/Password**.
4. **Authentication → Settings → Authorized domains**: add `dankerschen.github.io`.
5. **Firestore Database → Create database** in production mode.
6. **Firestore Database → Rules**: paste `firestore.rules` and **Publish**.

## How saving works

- Signed out: data stays in that browser.
- Signed in: data is saved to the private document `kapp/{uid}`. Devices are merged per day and the newer change wins.
- On first sign-in the app asks whether to take over the days already in the browser.
- Signing out removes the data from that browser; it stays in the account.

## Releasing a change

Bump `CACHE` in `sw.js` when the list of files changes.
