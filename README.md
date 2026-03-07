# Kishan Jotangiya — Portfolio
## Deploy in 3 Minutes on Netlify (FREE)

### Step 1 — Install dependencies locally
Make sure you have Node.js installed (nodejs.org), then open a terminal in this folder:
```
npm install
```

### Step 2 — Build the project
```
npm run build
```
This creates a `dist/` folder with all static files.

### Step 3 — Deploy to Netlify (Drag & Drop — No account needed)
1. Go to https://app.netlify.com/drop
2. Drag and drop the entire `dist/` folder
3. Your site is LIVE in seconds ✅
4. Netlify gives you a free URL like: https://random-name-123.netlify.app

### Step 4 (Optional) — Custom domain
- In Netlify dashboard → Domain settings → Add custom domain
- Point your domain DNS to Netlify

---
## Deploy on Cloudflare Pages (also free)
1. Push this whole folder to a GitHub repo
2. Go to dash.cloudflare.com → Pages → Connect to Git
3. Set:
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Click Deploy ✅

---
## Run locally for development
```
npm run dev
```
Opens at http://localhost:5173

---
## Project Structure
```
kishan-portfolio/
├── index.html          ← HTML entry point
├── vite.config.js      ← Vite config
├── package.json        ← Dependencies
├── public/
│   └── favicon.svg     ← Site icon
└── src/
    ├── main.jsx        ← React mount
    └── App.jsx         ← Full portfolio code
```
