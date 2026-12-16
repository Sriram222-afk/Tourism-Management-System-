# The Art of Travel — GitHub Pages edition

A complete static-hosting edition of the tourism website. It keeps React and TanStack Router, all travel images, search and filters, planning, and the existing Lovable Cloud connection. GitHub Pages does not run the original server runtime; this edition runs in the browser.

## Publish from this ZIP

1. Extract this ZIP. Create a GitHub repository with a `main` branch (a public repository works on GitHub Free).
2. Upload **the extracted contents directly into the repository root**, not a containing folder. Include the hidden `.github` directory and `.env.production` file. Using Git locally is the most reliable way to include hidden files.
3. In your GitHub repository, open **Settings → Pages → Build and deployment → Source**, and select **GitHub Actions**. Do not select “Deploy from a branch” for this source ZIP.
4. Open **Actions → Publish The Art of Travel to GitHub Pages → Run workflow**. Future pushes to `main` or `master` also publish automatically.
5. Wait for the build and deploy jobs to finish, then open the URL shown in the deployment. GitHub determines the repository path automatically; no repository name edits are required.

Root layout:

```text
.github/workflows/deploy-pages.yml
.env.production
.gitignore
index.html
package.json
package-lock.json
vite.config.ts
tsconfig.json
public/
src/
scripts/finalize-pages.mjs
README.md
```

The workflow installs dependencies, generates `dist/index.html`, `dist/assets/`, `dist/404.html`, and `dist/.nojekyll`, and publishes **dist**. Dependencies, generated build output, and repository metadata are intentionally not included in this source ZIP. Do not open index.html directly from your computer: it must be built and served.

## Login, signup, bookings and contact messages

These features continue to use the **existing Lovable Cloud backend**, not GitHub Pages. `.env.production` contains only the three public browser connection values; no private key or database password is included. Keep your Cloud project available. This ZIP does not contain a copy of database data or user accounts, and is not an offline or self-contained backend. Records use the same database as the Lovable preview and published app. Booking requests are not payments or supplier confirmations.

Before using signup on the new site, add the exact GitHub Pages site address, including its repository path, to the allowed authentication redirect URLs in your Lovable Cloud auth settings. For example, use `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/` for a project site. You may keep the existing Lovable URLs allowed too. Do not put a private service key into any VITE_ variable. If redirect settings have not been updated, confirmation links may return to the old site instead.

## Run locally

Node.js 22 or later is recommended.

```sh
npm ci
npm run dev
```

Vite's production mode loads `.env.production` automatically. For login and booking tests under `npm run dev`, first copy the public `.env.production` settings to `.env.local`.

Test a production build for a repository named `travel`:

```sh
PAGES_BASE_PATH=/travel/ npm run build
npm run preview
```

Open the preview address with `/travel/` appended. On Windows PowerShell set `$env:PAGES_BASE_PATH='/travel/'` before running the build. The GitHub workflow handles this automatically. For a user/organization site or custom domain, the workflow obtains the correct base from GitHub Pages.

Direct links and refreshes such as `/travel/hotels` use the generated 404 redirect to return to the app without losing the path, filters, or authentication fragments. This fallback involves one static 404 response before the app opens; it is not server-side rendering. Page-specific titles are applied after JavaScript runs. GitHub Pages does not provide server-rendered social previews for every route.

## Official GitHub documentation

- Custom workflows: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- Publishing source: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Root index.html requirements: https://docs.github.com/en/pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites

This package prepares publication; it does not create a repository or publish anything automatically until you upload it and run the workflow.
