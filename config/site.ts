import { dictionaries } from "@/lib/i18n";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://soerjo.github.io/my-profile-website"
).replace(/\/+$/, "");

export const siteConfig = {
  name: dictionaries.en.meta.title,
  description: dictionaries.en.meta.description,
  url: siteUrl,
  authorName: "Suryo Hastomo",
  username: "soerjo",
  twitterHandle: "soerj0",
  ogImage: "/og-image.jpg",
  keywords: [
    "Suryo Hastomo",
    "Software Engineer",
    "TypeScript",
    "NestJS",
    ".NET Core",
    "Java",
    "Go",
    "Microservices",
    "API Design",
    "System Architecture",
    "PostgreSQL",
    "Redis",
    "Docker",
    "AWS",
    "Indonesia",
    "Remote Engineer",
  ],
} as const;
