# MOHRIX — Personal Digital Identity

A responsive, bilingual (English / Arabic) personal landing page for MOHRIX. Built with static HTML, CSS, and JavaScript for GitHub Pages.

## Features
- Custom MOHRIX geometric monogram and dark crimson visual identity
- Responsive layout designed mobile-first
- English / Arabic language switch with RTL support
- Instagram, Telegram, Discord, and GitHub links configured
- Scroll progress, reveal effects, mobile navigation
- Reduced-motion accessibility support
- No backend, API keys, or build step required

## Personal links
Edit `assets/js/config.js` to update your social links.

Current configured links:
- Instagram: https://www.instagram.com/moh.x.dev/
- Telegram: https://t.me/b_u_dj
- Discord: https://discord.gg/TBzUjJRV
- GitHub: https://github.com/mohrix

## Deploy to GitHub Pages

### Option A — User site (recommended)
1. Create a GitHub repository named exactly `mohrix.github.io` under the `mohrix` account.
2. Upload all project files and folders to the repository root.
3. Open **Settings → Pages**.
4. Set the build and deployment source to **GitHub Actions**.
5. Push to the `main` branch. The workflow in `.github/workflows/deploy.yml` deploys automatically.
6. Visit `https://mohrix.github.io/` after the workflow completes.

### Option B — Project repository
If the repository has another name, GitHub Pages will normally publish under `https://mohrix.github.io/REPOSITORY/`. Check asset paths if using this option.

## Local preview
Open `index.html` in a browser. For a local server, run:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Free address
- GitHub Pages provides a free `github.io` address.
- Cloudflare Pages provides a free `pages.dev` subdomain for projects hosted there.
- A custom domain such as `.com` is generally a paid registration. Never enter payment details into unofficial “free domain” offers.

## Before launch
- Confirm the repository name and GitHub Pages settings.
- Test the live site on your own phone.
- Check all social destinations.
- Add a custom domain only if you own one and have configured DNS.

## License
Personal project starter. Replace or extend content as needed.
