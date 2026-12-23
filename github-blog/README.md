# LumaNotes — Static Blog for GitHub Pages

A vibrant, responsive HTML/CSS/JS blog template built for zero-config hosting on **GitHub Pages**.

## Features

- **Vibrant Modern Gradient Theme** with warm sunset/ocean accents and a light/dark mode toggle
- **Interactive Article Reader** with reading progress bar, copyable code blocks, share links, and next/previous navigation
- **Live Search, Topic Filters & Sorting** (`/` keyboard shortcut to focus search)
- **Likes & Bookmarks** saved automatically in the browser via `localStorage`
- **Built-in Post Composer** — click **Write Post** to draft and preview an article, then click **Download posts.js** to replace the file in your repo and commit

## Project Structure

```text
.
├── index.html      # Main page structure & modals
├── styles.css      # Vibrant gradient theme & responsive layout
├── posts.js        # Site config & blog articles
├── app.js          # Filtering, reader, bookmarks & post export
├── assets/         # Generated editorial cover artwork
├── .nojekyll       # Ensures GitHub Pages serves files directly
└── README.md
```

## Quick Customization

1. Open `posts.js` and update `window.SITE_CONFIG` with your brand name, author info, tagline, and GitHub link.
2. Add or edit entries in `window.INITIAL_POSTS`, or use the **Write Post** button on the live page and replace `posts.js` with the downloaded file.
3. Add your own cover images to `assets/` and reference them with relative paths (for example, `assets/my-cover.jpg`).

## Publishing on GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch** and select **main** / **(root)**.
4. Save — your blog will be live at `https://<username>.github.io/<repo>/`.
