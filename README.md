# MOHRIX — personal brand website

Static site (HTML, CSS, vanilla JS). No build step, no dependencies, no tracking. English (LTR) and Arabic (RTL), choice saved in `localStorage`.

## Edit your content
Everything personal lives in `assets/js/config.js`:
- `socials` — set `url` for GitHub, Telegram, Discord, YouTube, LinkedIn. Empty `""` = hidden everywhere (cards, footer, contact).
- `email` — shown in Contact only when set.
- `projects` — add objects (title, description, tags, repo, demo, image). Empty array shows the empty state.
- `i18n` — all English and Arabic text.

## Deploy to GitHub Pages
1. Create a **public** repo named `YOUR-GITHUB-USERNAME.github.io`.
2. In this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Launch MOHRIX"
   git remote add origin https://github.com/YOUR-GITHUB-USERNAME/YOUR-GITHUB-USERNAME.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` runs on every push to `main`. Check the **Actions** tab, then open `https://YOUR-GITHUB-USERNAME.github.io/`.

## Replace the placeholder URL
Replace `YOUR-GITHUB-USERNAME` in `index.html`, `robots.txt`, `sitemap.xml` and `assets/js/config.js`:
```bash
sed -i 's/YOUR-GITHUB-USERNAME/your-real-username/g' index.html robots.txt sitemap.xml assets/js/config.js
```
(On macOS use `sed -i ''`.) This fixes the canonical link and the social preview image URL. After deploying, test the preview with each platform's link debugger.

## Free address options
- **Free hosting subdomain** — `username.github.io`. Free, reliable, you don't own the name. Best starting point.
- **Free custom subdomain** — a name under someone else's domain (for example `you.some-service.dev`), pointed at GitHub Pages with a CNAME record. Free, but it depends on that service staying online. Check a service's current status and rules yourself before relying on it; I did not verify any.
- **Paid registered domain** — `yourname.com`, about a year at a time. You own it and can move hosts. Add it under Settings → Pages → Custom domain.

## Files
`index.html` · `assets/css/style.css` · `assets/js/{config,main}.js` · `assets/images/` (favicon, OG image) · `manifest.webmanifest` · `robots.txt` · `sitemap.xml` · `404.html` · `.github/workflows/deploy.yml`
