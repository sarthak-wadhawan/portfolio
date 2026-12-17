export type Project = {
  id: string;
  title: string;
  description: string;
  repository: string;
  demo?: string;
  preview: string;
};

export const projects: Project[] = [
  {
    id: "squirrel",
    title: "Squirrel",
    description: "Predicts whether a stock will rise or fall over the next five minutes.",
    repository: "https://github.com/sarthak-wadhawan/squirrel",
    demo: "https://seer-web-woad.vercel.app/",
    preview: "/previews/squirrel.svg",
  },
  {
    id: "atlas",
    title: "Atlas",
    description: "A stock research workspace for price charts, watchlists, market events, and SEC filings.",
    repository: "https://github.com/sarthak-wadhawan/atlas",
    demo: "https://atlas-ten-bay.vercel.app/",
    preview: "/previews/atlas.svg",
  },
  {
    id: "onyx",
    title: "Onyx",
    description: "Play against a chess engine or follow the tutorials to build one from scratch.",
    repository: "https://github.com/sarthak-wadhawan/onyxchess",
    demo: "https://onyxchessweb.vercel.app/",
    preview: "/previews/onyx.svg",
  },
  {
    id: "genius",
    title: "Genius",
    description: "One web app for AI-assisted chat and generating code, images, music, and video.",
    repository: "https://github.com/sarthak-wadhawan/genius",
    demo: "https://genius-navy-zeta.vercel.app/",
    preview: "/previews/genius.svg",
  },
  {
    id: "sans-comic",
    title: "Sans Comic",
    description: "A storefront prototype for shopping comics from Marvel, DC, and more; using Metron API",
    repository: "https://github.com/sarthak-wadhawan/sans-comic",
    demo: "https://sans-comic.netlify.app/",
    preview: "/previews/sans-comic.svg",
  },
  {
    id: "whisper",
    title: "Whisper",
    description: "A chat app for direct and group messages, with inline replies, reactions, and read receipts.",
    repository: "https://github.com/sarthak-wadhawan/whisper",
    demo: "https://whisper-orcin-sigma.vercel.app/",
    preview: "/previews/whisper.svg",
  },
  {
    id: "ml-scratch",
    title: "ML Scratch",
    description: "Machine learning from scratch in Python, including regression, decision trees, and neural networks.",
    repository: "https://github.com/sarthak-wadhawan/ml-scratch",
    preview: "/previews/ml-scratch.svg",
  },
];
