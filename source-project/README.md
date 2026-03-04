# KidSafe Chat Flow Demo

A Vite + React child-safe conversation prototype that is ready for **GitHub Pages**.

## What changed in this Pages-ready version

- Uses **HashRouter** so page-to-page navigation works on static hosting.
- Includes multiple app pages: **Home**, **Live Demo**, **How It Works**, and **Deploy**.
- Includes a **GitHub Actions workflow** that builds and publishes the app to GitHub Pages.
- Uses a **relative Vite base path** so you do not need to know your repo name ahead of time.

## What the app does

- A child types a question.
- The app extracts a main keyword locally.
- It checks whether the question matches a sensitive-topic list.
- If the topic is safe, it returns a child-friendly local response.
- If the topic is sensitive, it asks whether the child wants parents to know.
- If the child says yes, the app shows a **"Parents have been notified"** popup.

Right now, the app uses **local rule-based logic** so it runs fully in the browser without a backend.
You can later replace the safe-response function with a real LLM API and replace the popup with a real notification flow.

## Project structure

```text
kidsafe-chat-vite/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── components/
│   ├── lib/
│   ├── pages/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
└── README.md
```

## Run locally

### 1) Install dependencies

```bash
npm install
```

### 2) Start the development server

```bash
npm run dev
```

### 3) Open the printed local URL

Vite prints a local URL in your terminal (usually something like `http://localhost:5173`).

## Build locally

```bash
npm run build
```

## Preview the production build

```bash
npm run preview
```

## Upload to GitHub manually

1. Create a new GitHub repository.
2. Upload **all files in this project** to the repository.
3. Make sure the default branch is **main**.

You can also do it with Git:

```bash
git init
git add .
git commit -m "Initial KidSafe Chat GitHub Pages prototype"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

## Turn on GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings**.
3. Click **Pages** in the left sidebar.
4. Under **Build and deployment**, choose **GitHub Actions** as the source.
5. Push to `main` (or rerun the workflow).
6. Wait for the workflow named **Deploy to GitHub Pages** to finish.
7. Open the Pages URL shown in the Pages settings.

## Important navigation note

This project uses hash routes, so page URLs will look like:

- `#/`
- `#/demo`
- `#/how-it-works`
- `#/deploy`

That is what makes button-based navigation reliable on GitHub Pages.

## Where to customize next

### Replace local reply with a real LLM
Edit `generateSafeReply()` in `src/lib/safety.js`.

### Change what counts as sensitive
Edit `SENSITIVE_RULES` in `src/lib/safety.js`.

### Add a real parent notification flow
Replace the popup logic in `src/pages/DemoPage.jsx` with:

- an API request
- an email service
- SMS or push notifications

## Important prototype note

This is a UI and logic prototype, not a clinical or legal safety system. Before using it with real children, you should add:

- stronger moderation rules
- human review logic
- logging and audit controls
- privacy protections
- professional child-safety guidance


## GitHub Pages blank white page fix

If the site deploys but shows a blank white page, the most common cause is the JavaScript bundle loading from the wrong path. This project now auto-detects the repository name during GitHub Actions and builds with the correct GitHub Pages base path automatically.

- For a normal project repo like `my-kidsafe-app`, assets are built under `/my-kidsafe-app/`
- For a user site repo like `username.github.io`, assets are built from `/`

If you update an existing repo, push the new `vite.config.js` and workflow file, then re-run the Pages workflow.
