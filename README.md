# Nabojwal Acharjee — academic homepage

Complete React + TypeScript + Vite source for the approved academic website, ready for GitHub Pages. Includes the portrait, CV, and final two-deer background. No API keys, server, or ChatGPT account are needed.

## Publish at https://nabojwal.github.io/

1. Create or open the GitHub repository `nabojwal/nabojwal.github.io`. The repository name must match your GitHub username followed by `.github.io`; substitute your actual username if different. Back up any existing website before replacing its files.
2. Extract this ZIP. Put the **contents** of the `nabojwal.github.io` folder at the repository root. `package.json`, `src/`, and `.github/` must be directly at the root, not inside another folder. Upload the extracted files, not the ZIP.
3. Ensure `.github/workflows/deploy.yml` is included. Some file pickers hide dot folders; if necessary, create this exact file path in GitHub and paste the supplied workflow.
4. In **Settings → Pages → Build and deployment → Source**, select **GitHub Actions**.
5. Push/commit these files to `main`. Open **Actions → Deploy academic homepage to GitHub Pages** and wait for the build and deployment to succeed. If you enabled Pages after the initial push, use **Run workflow** to trigger it again.
6. Open `https://nabojwal.github.io/` after deployment succeeds. Every later push to `main` republishes your changes.

If your default branch is `master`, change `branches: [main]` in the workflow to `branches: [master]`. Remove or disable any old workflow that also publishes this same site. The supplied workflow uses GitHub's built-in token; no personal access token is needed.

Use **GitHub Actions**, not **Deploy from a branch**, for this source package: Vite must build the React/TypeScript files before publication.

## Run locally

Install Node.js 24, then run these commands from the folder containing `package.json`:

```sh
npm install --global pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. To check and preview a production build:

```sh
pnpm typecheck
pnpm build
pnpm preview
```

Do not open `index.html` directly in your browser; use Vite. The production output is generated in `dist/`.

## Edit the content

| What to change | File |
| --- | --- |
| Name, affiliation, profile links | `src/data/profile.ts` |
| Introductory biography | `src/sections/HeroSection.tsx` |
| Research description | `src/sections/ResearchSection.tsx` |
| Publications and manuscript status | `src/data/publications.ts` |
| Updates | `src/App.tsx` |
| Typography, spacing, colors, responsive layout | `src/index.css` |
| Navigation and footer | `src/components/Navbar.tsx`, `src/components/Footer.tsx` |
| CV | `src/imports/CV_GE_Nabojwal.pdf` |
| Portrait | `src/imports/2cd2911a-442d-474d-bc8e-336919e2d361.png` |
| Fixed deer background | `src/imports/iitm-deer.png` |
| Page title and description | `index.html` |

Replace image/PDF files under the same filenames to keep existing imports working. Each publication needs a unique ID; preserve the distinction between published papers and manuscripts under review.

The two-deer image is fixed to the viewport behind the scrolling content. The white reading sheet protects text legibility; the image becomes smaller on mobile and is omitted when printing. Adjust `.campus-background` in `src/index.css` to change its size or position.

## Use a project repository instead

The included `base: '/'` in `vite.config.ts` is correct for a root site such as `https://nabojwal.github.io/` or a custom domain. For a project site such as `https://nabojwal.github.io/research/`, change it to `base: '/research/'` before building.

## About this export

This export preserves the approved live design from source commit `66db63761dfd80faed7e2f933df9b8f9acfc2b66`. It adds a GitHub Pages workflow, local setup instructions, and an explicit type-check command. Hosting-specific metadata and unused earlier design components are excluded. GitHub deployment is performed by your repository after upload; it has not been run on your account by this export.

References:
- https://vite.dev/guide/static-deploy.html#github-pages
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
