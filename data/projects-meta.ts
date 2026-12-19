export interface ProjectMeta {
  id: string;
  name: string;
  tagline?: string;
  description: string;
  tags: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  status?: string;
  visibility?: "Public" | "Private Repo";
  details?: {
    overview: string;
    features: string[];
    technicalHighlights: string[];
    gallery?: string[];
  };
}

export const flagshipProjects: ProjectMeta[] = [
  {
    id: "ryvot",
    name: "Ryvot",
    tagline: "Live creator–fan match queue & Fast Pass",
    status: "Live",
    visibility: "Private Repo",
    description:
      "A live queue platform for mobile gaming creators in Nigeria. Fans join a 1v1 or Squad Fill line for free, with an optional Fast Pass (payments in test mode).",
    image: "/images/projects/ryvot/preview.png",
    liveUrl: "https://ryvot.app",
    tags: ["Next.js 16", "React 19", "TypeScript", "Prisma 7", "Neon Postgres", "Tailwind CSS"],
    details: {
      overview:
        "Ryvot (The Line) lets mobile gaming creators run structured 1v1 and Squad Fill queues during livestreams. Fans can join for free as guests without mandatory sign-up, with an optional Fast Pass flow (payments in test mode).",
      features: [
        "1v1 and Squad Fill live queue modes for 9 mobile titles (CODM, PUBG Mobile, Free Fire, eFootball, etc.)",
        "Free queue join + optional Fast Pass flow (payments in test mode)",
        "Guest fan flow with optional login and secure Watch Live links",
        "Creator admin dashboard for payouts, KYC, and queue control",
      ],
      technicalHighlights: [
        "Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4",
        "Prisma 7 with Neon Serverless Postgres adapter",
        "Automated verification scripts for auth, queue scope, and URL integrity",
      ],
      gallery: [
        "/images/projects/ryvot/preview.png",
        "/images/projects/ryvot/live.png",
        "/images/projects/ryvot/queue.png",
        "/images/projects/ryvot/host.png",
      ],
    },
  },
  {
    id: "pocketpadi",
    name: "PocketPadi",
    tagline: "Shared money notebook for two",
    status: "Live",
    visibility: "Private Repo",
    description:
      "A shared record for money kept with someone you trust. Track pots, savings targets, and manager-approved entries without touching bank funds.",
    image: "/images/projects/pocketpadi/dashboard.png",
    liveUrl: "https://pocketpadi.vercel.app/start",
    tags: ["Next.js 16", "React 19", "TypeScript", "Neon Auth", "Prisma 7", "Tailwind CSS"],
    details: {
      overview:
        "PocketPadi is like a shared notebook beside a jar of money. Two people (a manager and a member) track what goes into named pots like Rent or Stock, and every member entry needs manager approval before it counts toward the balance.",
      features: [
        "Two-seat pockets (Manager & Member) joined via a short shareable key",
        "Named pots with optional savings targets, counts, and holder notes",
        "Approval workflow: member entries wait for manager confirmation",
        "Private bank balance check visible only to the pocket manager",
      ],
      technicalHighlights: [
        "Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4",
        "Neon Postgres with Prisma 7 and Neon Auth (email/password + Google)",
        "40-second product walkthrough video rendered with HyperFrames",
      ],
      gallery: [
        "/images/projects/pocketpadi/dashboard.png",
        "/images/projects/pocketpadi/pots.png",
        "/images/projects/pocketpadi/history.png",
        "/images/projects/pocketpadi/pockets.png",
        "/images/projects/pocketpadi/preview.png",
      ],
    },
  },
];

export const publicProjects: ProjectMeta[] = [
  {
    id: "Personal-Habit-Tracker",
    name: "Personal Habit Tracker",
    visibility: "Public",
    description:
      "Local-first habit tracking web app with streak tracking and an activity heatmap.",
    githubUrl: "https://github.com/oneilh/Personal-Habit-Tracker",
    tags: ["React", "Vite", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "event_planner",
    name: "Event Planner",
    visibility: "Public",
    description:
      "Web application for organizing schedules, tasks, and event details.",
    githubUrl: "https://github.com/oneilh/event_planner",
    tags: ["JavaScript", "Frontend"],
  },
  {
    id: "space_tourism",
    name: "Space Tourism",
    visibility: "Public",
    description:
      "Multi-page responsive space exploration site with interactive destination and crew views.",
    image: "/images/projects/space-tourism/thumbnail.png",
    githubUrl: "https://github.com/oneilh/space_tourism",
    tags: ["React", "Responsive UI", "CSS"],
  },
];

export const academicProjects: ProjectMeta[] = [
  {
    id: "outsy",
    name: "Outsy",
    tagline: "BSc Capstone Project",
    status: "Submitted MVP (Incomplete)",
    visibility: "Public",
    description:
      "A curated outing discovery app designed to help users pick an outing spot in under 60 seconds. Submitted as an incomplete academic capstone.",
    image: "https://github.com/oneilh/outsy--app1/raw/master/screenshots/image.png",
    githubUrl: "https://github.com/oneilh/outsy--app1",
    liveUrl: "https://outsy-app1.vercel.app",
    tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS v4", "School Project"],
    details: {
      overview:
        "Outsy was built for my BSc IT & Business Information Systems capstone to reduce decision fatigue when choosing outing spots. While the submitted version is incomplete, it demonstrates the core discovery UI and mobile-first layout.",
      features: [
        "Curated outing discovery flow",
        "Progressive content disclosure for quick decisions",
        "Mobile-first responsive layout",
      ],
      technicalHighlights: [
        "Next.js App Router with Server Components",
        "Tailwind CSS v4 and Base UI primitives",
        "Supabase client setup for planned relational backend",
      ],
      gallery: [
        "https://github.com/oneilh/outsy--app1/raw/master/screenshots/image.png",
        "https://github.com/oneilh/outsy--app1/raw/master/screenshots/image%20copy.png",
        "https://github.com/oneilh/outsy--app1/raw/master/screenshots/image%20copy%202.png",
        "https://github.com/oneilh/outsy--app1/raw/master/screenshots/image%20copy%203.png",
      ],
    },
  },
  {
    id: "esports-bi",
    name: "Esports BT Case Study",
    tagline: "Business Intelligence Coursework",
    status: "Coursework",
    description:
      "Data mining and visual analytics study on esports tournaments (2014–2019), using K-Means clustering to uncover prize distribution patterns.",
    image: "/images/bi-case-study/cover.png",
    tags: ["Tableau", "Orange", "K-Means Clustering", "Data Mining"],
    details: {
      overview:
        "A Business Intelligence coursework study analyzing esports tournament data (2014–2019) to categorize tiers and surface insights for sponsors and organizers.",
      features: [
        "Regional and yearly prize distribution analysis",
        "K-Means clustering into low, medium, and high-tier tournaments",
        "Silhouette analysis for cluster validation",
      ],
      technicalHighlights: [
        "Data mining workflows in Orange",
        "Interactive dashboards in Tableau",
      ],
      gallery: [
        "/images/bi-case-study/workflow.png",
        "/images/bi-case-study/countries-bar.png",
        "/images/bi-case-study/prize-trend.png",
        "/images/bi-case-study/silhouette.png",
        "/images/bi-case-study/dashboard-1.png",
        "/images/bi-case-study/dashboard-2.png",
      ],
    },
  },
];

export const morePublicRepos = [
  {
    name: "cybite-landing-page",
    description: "Landing page built for Cybite Academy.",
    githubUrl: "https://github.com/oneilh/cybite-landing-page",
  },
  {
    name: "Rock-Paper-Scissors",
    description: "Interactive browser game.",
    githubUrl: "https://github.com/oneilh/Rock-Paper-Scissors",
  },
];
