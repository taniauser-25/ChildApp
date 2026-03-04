# KidSafe Chat - manual GitHub Pages upload

This package is designed for **manual upload in the GitHub web UI**.

## Easiest deploy method (no hidden `.github` folder needed)

1. Create a GitHub repository.
2. Upload **everything in this package** to the root of the repo.
3. In GitHub, go to **Settings -> Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Choose:
   - **Branch:** `main`
   - **Folder:** `/docs`
6. Click **Save**.
7. Wait about 1-2 minutes, then open the Pages URL.

## Why this version works better for manual upload

- The live site is already prebuilt inside the `docs/` folder.
- The app uses **relative asset paths**, so it works from a GitHub Pages project URL.
- The app uses **hash routing**, so page-to-page navigation works on Pages.
- No workflow file is required.

## Where the live site files are

- `docs/index.html`
- `docs/assets/...`

## Where the editable source code is

- `source-project/`

If you want to change the app later:
1. Edit files inside `source-project/`
2. Run locally:
   - `npm install`
   - `npm run build`
3. Copy the new build output from `source-project/dist/` into `docs/`
4. Re-upload the updated `docs/` folder to GitHub

## Main pages in the app

- Home
- Live Demo
- How It Works
- Deploy

These are navigated with in-app buttons and work on GitHub Pages.
