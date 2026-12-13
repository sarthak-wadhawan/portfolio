# Sarthak Wadhawan Portfolio

A single-page portfolio built with Next.js, React, TypeScript, and CSS, featuring custom SVG previews, live project demos, and a downloadable résumé.
# Index

Index is my portfolio for web development, machine learning, and market research projects. Built with Next.js, React, TypeScript, and CSS. [Live Link](https://portfolio-hazel-five-37.vercel.app/)

<img src="app/icon.svg" alt="Index logo" width="300" target = ""><br/>


### Functionality

Index lets visitors

- Browse projects with custom SVG previews and short descriptions.
- Open a live demo, browse the source code, or view a project screenshot.
- Read about my experience and find my GitHub and LinkedIn profiles.
- View or download my résumé as a PDF.

### Demo

1. Open the portfolio and scroll to **Projects**.
2. Select a project preview to open its live demo. Projects without a demo link go to GitHub.
3. Select **Résumé** in the header to view the PDF, or **Download résumé** at the bottom to save it.

### System Design

Next.js reads the project list from `data/projects.ts` and generates the portfolio page at build time. Vercel serves the page alongside the SVGs, screenshots, and résumé in `public/`. When a commit reaches the branch connected to Vercel, it triggers a new build.

| File or folder | Purpose |
| --- | --- |
| `app/page.tsx` | Renders the introduction, project grid, experience, and contact links |
| `app/layout.tsx` | Sets the browser tab title and page metadata |
| `app/globals.css` | Defines the monochrome theme and responsive layout |
| `data/projects.ts` | Stores the project list in display order |
| `public/previews/` | Stores the SVG project previews |
| `public/screenshots/` | Stores screenshots linked from the project cards |
| `public/resume.pdf` | Serves the résumé for viewing and downloading |

### Technologies Used

- Next.js
- React
- TypeScript
- CSS
- SVG
- Vercel

### How to Run Locally

Use Node.js 22 or 24.

**Step 1 — Clone the repository**

```sh
git clone YOUR_REPOSITORY_URL index
cd index
```

**Step 2 — Install dependencies**

```sh
npm ci
```

**Step 3 — Start the development server**

```sh
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### How to Add Your Own Projects

**Step 1 — Add the preview and screenshot**

Put your SVG in `public/previews/`. If you have a screenshot, put it in `public/screenshots/`.

**Step 2 — Add an entry to `data/projects.ts`**

Add an object to the `projects` array. Give it a unique `id` and place it where you want it to appear on the page.

```ts
{
  id: "my-project",
  title: "My Project",
  description: "A short description of what the project does.",
  repository: "https://github.com/your-username/my-project",
  demo: "https://your-project.example.com",
  preview: "/previews/my-project.svg",
  screenshot: "/screenshots/my-project.webp",
},
```

The `demo` and `screenshot` fields are optional. Remove either field if you don’t have a URL or screenshot for it. Asset paths start with `/previews/` or `/screenshots/` because Next.js serves `public/` from the site root.

**Step 3 — Check the project and push**

Run `npm run dev` and check that the preview loads and the links open correctly. Then commit and push your changes to the branch connected to Vercel.

To personalize the rest of the portfolio, update `app/page.tsx` with your own details, change the page title in `app/layout.tsx`, and replace `public/resume.pdf`.
