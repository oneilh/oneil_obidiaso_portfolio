export interface Profile {
  name: string;
  role: string;
  email: string;
  linkedin: string;
  github: string;
  resume: string;
}

export const profile: Profile = {
  name: "O'Neil Obidiaso",
  role: "Frontend Engineer & Product Builder",
  email: "oneilhville@gmail.com",
  linkedin: "https://www.linkedin.com/in/o-neil-obidiaso-1172b5293",
  github: "https://github.com/oneilh",
  resume: "/resume.pdf",
};

export const coreStack = [
  "Next.js",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Prisma",
  "PostgreSQL",
  "Neon",
  "Supabase",
  "Figma",
  "Vercel",
];

export const timeline = [
  {
    title: "Cybite Academy",
    role: "UI/UX & Frontend Tutor",
    date: "2023 — Aug 2025",
    description:
      "Taught UI/UX principles and frontend development, mentoring students through hands-on web projects.",
  },
  {
    title: "Freelance Software Engineer",
    role: "Independent",
    date: "2024 — Present",
    description:
      "Built custom web applications and landing pages focused on clean UX and fast delivery.",
  },
  {
    title: "Middlesex University, London",
    role: "BSc IT & Business Information Systems",
    date: "Graduate",
    description:
      "Focused on Business Intelligence, Strategic Information Systems, IT Deployment, and Technology Entrepreneurship.",
  },
];
