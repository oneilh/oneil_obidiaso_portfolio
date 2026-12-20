export interface Profile {
  name: string;
  role: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  resume: string;
}

export const profile: Profile = {
  name: "O'Neil Obidiaso",
  role: "Junior Frontend Engineer",
  location: "Oldbury, West Midlands",
  email: "oneilhville@gmail.com",
  linkedin: "https://www.linkedin.com/in/o-neil-obidiaso-1172b5293",
  github: "https://github.com/oneilh",
  resume: "https://drive.google.com/file/d/1_1gIWpCeQZarKfDPVXKKDrYFDuCK461J/view",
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
    role: "Co-founder & Frontend Tutor",
    date: "Dec 2023 - Jul 2025",
    description:
      "Co-founded Cybite Academy and taught around 50 students HTML, CSS, JavaScript, React, and UI/UX basics through practical projects.",
  },
  {
    title: "Middlesex University, London",
    role: "BSc IT & Business Information Systems · First Class Honours",
    date: "2026",
    description:
      "Graduated with First Class Honours. Focused on Business Intelligence, Strategic Information Systems, IT Deployment, and Technology Entrepreneurship.",
  },
];
