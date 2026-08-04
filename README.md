# Testing — Netlify Demo

A small [Vite](https://vite.dev/) site in `D:\Testing`, ready to run locally and deploy on [Netlify](https://www.netlify.com/).

## Run locally

```bash
cd D:\Testing
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Deploy to Netlify

### Option 1: Drag & drop (fastest)

1. Run `npm run build`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder onto the page

### Option 2: Connect GitHub (recommended)

1. Initialize git and push to GitHub:

   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_REPO_URL
   git push -u origin main
   ```

2. In [Netlify](https://app.netlify.com/):
   - Click **Add new site** → **Import an existing project**
   - Connect your GitHub repo
   - Netlify reads `netlify.toml` automatically:
     - **Build command:** `npm run build`
     - **Publish directory:** `dist`
   - Click **Deploy site**

### Option 3: Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

Every push to `main` will trigger a new deploy when using Git integration.
