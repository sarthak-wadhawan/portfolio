export type Project = {
  id: string;
  title: string;
  description: string;
  repository: string;
  demo?: string;
  preview: string;
  screenshot?: string;
};

export const projects: Project[] = [
  {
    id: "squirrel",
    title: "Squirrel",
    description: "Predicts whether a stock will rise or fall over the next five minutes.",
    repository: "https://github.com/sarthak-wadhawan/squirrel",
    demo: "https://seer-web-woad.vercel.app/",
    preview: "/previews/squirrel.svg",
    screenshot: "/screenshots/squirrel.webp",
  },
  {
    id: "atlas",
    title: "Atlas",
    description: "A stock research workspace for price charts, watchlists, market events, and SEC filings.",
    repository: "https://github.com/sarthak-wadhawan/atlas",
    demo: "https://atlas-ten-bay.vercel.app/",
    preview: "/previews/atlas.svg",
    screenshot: "/screenshots/atlas.webp",
  },
  {
    id: "onyx",
    title: "Onyx",
    description: "Play against a chess engine or follow the tutorials to build one from scratch.",
    repository: "https://github.com/sarthak-wadhawan/onyxchess",
    demo: "https://onyxchessweb.vercel.app/",
    preview: "/previews/onyx.svg",
    screenshot: "/screenshots/onyx.webp",
  },
  {
    id: "genius",
    title: "Genius",
    description: "One web app for AI-assisted chat and generating code, images, music, and video.",
    repository: "https://github.com/sarthak-wadhawan/genius",
    demo: "https://genius-navy-zeta.vercel.app/",
    preview: "/previews/genius.svg",
    screenshot: "/screenshots/genius.webp",
  },
  {
    id: "sans-comic",
    title: "Sans Comic",
    description: "A storefront prototype for browsing Marvel comics and adding issues to a cart.",
    repository: "https://github.com/sarthak-wadhawan/sans-comic",
    demo: "https://sanscomic.netlify.app/",
    preview: "/previews/sans-comic.svg",
    screenshot: "/screenshots/sans-comic.webp",
  },
  {
    id: "ml-scratch",
    title: "ML Scratch",
    description: "Python implementations of regression, decision trees, discriminant analysis, and neural networks.",
    repository: "https://github.com/sarthak-wadhawan/ml-scratch",
    preview: "/previews/ml-scratch.svg",
    screenshot: "/screenshots/ml-scratch.webp",
  },
];
