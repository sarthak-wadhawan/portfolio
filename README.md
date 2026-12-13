# Sarthak Wadhawan Portfolio

A single-page Next.js portfolio built with TypeScript. The project grid follows the GitHub pins at the time of handoff.

## Run locally

Use Node.js 22 or 24.

```sh
npm ci
npm run dev
```

Open http://localhost:3000.

## Edit content

- Edit `data/projects.ts` to add, reorder, or update projects. The `demo` and `screenshot` fields are optional. With no demo, the project links to its repository.
- Add SVG previews to `public/previews/` and screenshots to `public/screenshots/`. Use the matching site-relative paths in the project file.
- Replace `public/resume.pdf` to update both résumé links.
- Edit `app/page.tsx` for the introduction, experience, or contact links.

The SVGs are illustrations of project interfaces and architecture. Screenshots are separate files. Atlas, Squirrel, and Onyx screenshots come from their deployed sites. Genius, Sans Comic, and ML Scratch visuals come from the linked repositories. The résumé and every asset in `public/` are served to site visitors.

## Deploy on Vercel

Push this folder to a private GitHub repository, then import that repository in Vercel using the Next.js preset. Leave the build command at its default. The site requires no environment variables. Editing access follows the permissions on the private repository.

To verify the production build locally, run `npm run build` and `npm start`.
