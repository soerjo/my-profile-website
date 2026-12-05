"use client";

import Image from "next/image";
import {
  ArrowUpRight,
  Download,
  FileText,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { HeroScene } from "@/components/hero-scene";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/language-provider";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { ThemeToggle } from "@/components/theme-toggle";
import { dictionaries } from "@/lib/i18n";
import { cn } from "@/lib/utils";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2.17c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.04 11.04 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.79 1.07.79 2.16v3.2c0 .31.2.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z" />
    </svg>
  );
}

const CV_PATH = "/cv-suryo-hastomo.pdf";
const EMAIL = "ryohastomo@gmail.com";
const GITHUB_URL = "https://github.com/soerjo";
const LINKEDIN_URL = "https://www.linkedin.com/in/suryo-hastomo-786110166";

const skillGroups = [
  {
    accent: "text-cyan-600 dark:text-cyan-300",
    gradient: "from-cyan-400 to-blue-500",
    badge:
      "border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400/30 dark:text-cyan-200",
    items: ["TypeScript", "Java", "C# (.NET Core)", "Go", "SQL"],
  },
  {
    accent: "text-violet-600 dark:text-violet-300",
    gradient: "from-violet-500 to-fuchsia-500",
    badge:
      "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:border-violet-400/30 dark:text-violet-200",
    items: ["NestJS", "Express", "Java Spring", ".NET Core", "ReactJS"],
  },
  {
    accent: "text-emerald-600 dark:text-emerald-300",
    gradient: "from-emerald-400 to-teal-500",
    badge:
      "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:border-emerald-400/30 dark:text-emerald-200",
    items: ["AWS (IBM Power Infrastructure)", "Docker", "Linux (Ubuntu)"],
  },
  {
    accent: "text-amber-600 dark:text-amber-300",
    gradient: "from-amber-400 to-orange-500",
    badge:
      "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:border-amber-400/30 dark:text-amber-200",
    items: ["PostgreSQL", "MySQL", "Redis", "MQTT", "Socket.IO"],
  },
  {
    accent: "text-pink-600 dark:text-pink-300",
    gradient: "from-pink-500 to-rose-500",
    badge:
      "border-pink-500/40 bg-pink-500/10 text-pink-700 dark:border-pink-400/30 dark:text-pink-200",
    items: ["Unit Testing", "Integration Testing", "Git", "Postman", "Debugging Tools"],
  },
];

const projects = [
  {
    gradient: "from-cyan-400 to-blue-500",
    tags: ["Node.js", ".NET Core", "TypeScript", "Redis"],
  },
  {
    gradient: "from-violet-500 to-fuchsia-500",
    tags: ["TypeScript", "NestJS", "Microservices", "PostgreSQL"],
  },
  {
    gradient: "from-emerald-400 to-teal-500",
    tags: ["GIS Integration", "TypeScript", "PostgreSQL"],
  },
  {
    gradient: "from-amber-400 to-orange-500",
    tags: ["ReactJS", "Node.js", "MySQL"],
  },
  {
    gradient: "from-pink-500 to-rose-500",
    tags: ["Blockchain Integration", "Node.js", "MySQL"],
  },
  {
    gradient: "from-indigo-500 to-violet-500",
    tags: ["Node.js", "Web Scraping", "Batch Jobs"],
  },
];

const experiences = [
  {
    role: "Full Stack Engineer",
    place: "Siloam Hospitals Group · Remote/Hybrid",
    tools: [
      "Node.js",
      ".NET Core",
      "TypeScript",
      "SQL Server",
      "Redis",
      "Unit Testing",
      "Integration Testing",
      "REST API",
      "Git",
      "JIRA",
    ],
  },
  {
    role: "Backend Developer",
    place: "Datacakra",
    tools: [
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "MQTT",
      "Socket.IO",
      "Microservices",
      "Batch Jobs",
      "GIS Integration",
      "Git",
    ],
  },
  {
    role: "Backend Developer",
    place: "BudiMind Digital Agency · Remote",
    tools: ["Go", "NestJS", "MySQL", "Redis", "Batch Jobs", "Git", "REST API"],
  },
  {
    role: "Full Stack Engineer",
    place: "Dewatic",
    tools: [
      "Node.js",
      "ReactJS",
      "MySQL",
      "Blockchain Integration",
      "Web Scraping",
      "Batch Jobs",
      "Git",
    ],
  },
];

const education = {
  place: "Universitas Pamulang",
};

const marqueeTechs = [
  "TypeScript",
  "NestJS",
  ".NET Core",
  "Java",
  "Go",
  "PostgreSQL",
  "Redis",
  "Docker",
  "MQTT",
  "Socket.IO",
  "AWS",
  "ReactJS",
];

const experienceAccents = [
  "border-cyan-400 dark:border-cyan-400",
  "border-violet-400 dark:border-violet-400",
  "border-emerald-400 dark:border-emerald-400",
  "border-amber-400 dark:border-amber-400",
];

const projectParallaxSpeeds = [-0.055, 0.07, -0.03];

export default function Home() {
  const { lang } = useLanguage();
  const t = dictionaries[lang];

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-violet-400/25 blur-3xl dark:bg-violet-600/25" />
        <div className="absolute right-[-6rem] top-[20rem] h-[20rem] w-[20rem] rounded-full bg-cyan-300/30 blur-3xl dark:bg-cyan-500/20" />
        <div className="absolute bottom-[-6rem] left-[-4rem] h-[18rem] w-[18rem] rounded-full bg-fuchsia-300/25 blur-3xl dark:bg-fuchsia-600/15" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,transparent_0%,var(--background)_70%)]" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-20 border-b border-border/60 bg-background/80 backdrop-blur-md dark:border-white/10 dark:bg-background/70 dark:shadow-[0_0_40px_rgba(139,92,246,0.15)]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#home"
            className="flex items-center gap-2 font-semibold tracking-tight"
          >
            <Image
              src="/logo.png"
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-lg object-contain"
            />
            <span aria-hidden="true" className="hidden sm:inline">
              Suryo Hastomo
            </span>
            <span className="sr-only">Suryo Hastomo</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#about" className="transition-colors hover:text-foreground">
              {t.nav.about}
            </a>
            <a href="#skills" className="transition-colors hover:text-foreground">
              {t.nav.skills}
            </a>
            <a
              href="#projects"
              className="transition-colors hover:text-foreground"
            >
              {t.nav.projects}
            </a>
            <a
              href="#contact"
              className="transition-colors hover:text-foreground"
            >
              {t.nav.contact}
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageToggle />
            <ThemeToggle />
            <a
              href="#contact"
              className={cn(
                buttonVariants({ size: "sm" }),
                "rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 text-white hover:opacity-90 dark:shadow-[0_0_20px_rgba(168,85,247,0.45)]"
              )}
            >
              <span className="hidden sm:inline">{t.nav.contactCta}</span>
              <span className="sm:hidden">{t.nav.contactCtaShort}</span>
            </a>
          </div>
        </div>
      </header>

      <main id="home" className="mx-auto max-w-6xl px-6">
        {/* Hero */}
        <section className="relative grid gap-10 py-20 md:grid-cols-[1.3fr_0.7fr] md:items-center md:py-28">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:radial-gradient(ellipse_75%_70%_at_60%_45%,black_35%,transparent_78%)]"
          >
            <HeroScene />
          </div>
          <div className="relative z-10 space-y-6">
            <Badge
              variant="secondary"
              className="rounded-full px-3 py-1 text-sm"
            >
              <Sparkles className="mr-1.5 size-3.5" />
              {t.hero.badge}
            </Badge>

            <div className="space-y-4">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Software Engineer
              </p>
              <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-5xl md:text-6xl">
                {t.hero.greetingLead}{" "}
                <span className="bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent dark:from-cyan-300 dark:via-violet-300 dark:to-fuchsia-300">
                  Suryo Hastomo
                </span>
                .
              </h1>
              <p className="max-w-2xl text-pretty text-lg leading-8 text-muted-foreground">
                {t.hero.intro}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={CV_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-6 text-white hover:opacity-90 dark:shadow-[0_0_28px_rgba(168,85,247,0.45)]"
                )}
              >
                <FileText className="size-4" />
                {t.hero.viewCv}
              </a>
              <a
                href={CV_PATH}
                download="Suryo-Hastomo-CV.pdf"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-full px-6"
                )}
              >
                <Download className="size-4" />
                {t.hero.downloadCv}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-full px-6"
                )}
              >
                <Mail className="size-4" />
                {t.hero.emailMe}
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4" />
                Banten, Indonesia
              </span>
              <span className="hidden h-4 w-px bg-border sm:inline-block" />
              <span>Open to Remote / Relocation</span>
            </div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-sm">
            <Card className="animate-floaty border-border/70 bg-card/70 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:shadow-[0_0_40px_rgba(139,92,246,0.18)]">
              <CardContent className="flex flex-col items-center gap-5 p-8 text-center">
                <div className="relative">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-cyan-400/50 via-violet-500/40 to-fuchsia-500/40 blur-sm dark:from-cyan-400/60 dark:via-violet-500/50 dark:to-fuchsia-500/50" />
                  <Avatar className="relative size-28 border-4 border-background shadow-md">
                    <AvatarImage
                      src="/profile.jpg"
                      alt={t.hero.profileAlt}
                    />
                    <AvatarFallback className="bg-primary/10 text-2xl font-semibold text-primary">
                      SH
                    </AvatarFallback>
                  </Avatar>
                </div>

                <div className="space-y-1">
                  <p className="text-xl font-semibold">Suryo Hastomo</p>
                  <p className="text-sm text-muted-foreground">
                    Software Engineer
                  </p>
                </div>

                <Separator />

                <div className="grid w-full grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-lg font-semibold">4+</p>
                    <p className="text-xs text-muted-foreground">
                      {t.hero.years}
                    </p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold">100rb+</p>
                    <p className="text-xs text-muted-foreground">{t.hero.users}</p>
                  </div>
                  <div>
                    <p className="text-lg font-semibold">99%+</p>
                    <p className="text-xs text-muted-foreground">{t.hero.reliability}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "icon" }),
                      "rounded-full"
                    )}
                  >
                    <GitHubIcon className="size-4" />
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "icon" }),
                      "rounded-full"
                    )}
                  >
                    <LinkedInIcon className="size-4" />
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    aria-label="Email"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "icon" }),
                      "rounded-full"
                    )}
                  >
                    <Mail className="size-4" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        <div
          aria-hidden="true"
          className="overflow-hidden py-4 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
        >
          <div className="animate-marquee flex w-max motion-reduce:animate-none hover:[animation-play-state:paused]">
            {Array.from({ length: 2 }).map((_, copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1}
                className="flex items-center gap-10 pr-10"
              >
                {marqueeTechs.map((tech) => (
                  <span
                    key={`${copy}-${tech}`}
                    className="flex items-center gap-10 text-sm font-semibold uppercase tracking-[0.25em] text-muted-foreground"
                  >
                    {tech}
                    <Sparkles className="size-4 text-violet-500 dark:text-fuchsia-400" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* About */}
        <Reveal>
        <section
          id="about"
          className="relative grid gap-10 py-20 md:grid-cols-2 md:items-start"
        >
          <Parallax
            speed={-0.12}
            className="pointer-events-none absolute inset-0 overflow-hidden"
            innerClassName="relative h-full"
          >
            <div className="absolute -right-24 top-16 h-72 w-72 rounded-full bg-cyan-400/25 blur-3xl dark:bg-cyan-500/20" />
            <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-600/20" />
          </Parallax>
          <Parallax
            axis="x"
            speed={0.16}
            className="pointer-events-none absolute inset-x-0 top-2 overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="text-outline block select-none whitespace-nowrap pr-4 text-right text-[6rem] font-bold leading-none sm:text-[9rem]"
            >
              CODE
            </span>
          </Parallax>
          <Parallax speed={0.06} className="relative">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300">
              {t.about.eyebrow}
            </p>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500" />
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {t.about.heading}
            </h2>
            <p className="leading-8 text-muted-foreground">{t.about.p1}</p>
            <p className="leading-8 text-muted-foreground">{t.about.p2}</p>
          </div>
          </Parallax>

          <Parallax speed={-0.05} className="relative">
          <div className="space-y-4">
            {experiences.map((item, index) => (
              <Card
                key={item.place}
                className={cn(
                  "border-l-4 border-border/70 bg-card/60 dark:border-white/10 dark:bg-white/5 dark:backdrop-blur dark:shadow-[0_0_32px_rgba(139,92,246,0.12)]",
                  experienceAccents[index % experienceAccents.length],
                )}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <CardTitle className="text-lg">{item.role}</CardTitle>
                      <CardDescription className="mt-1">
                        {item.place}
                      </CardDescription>
                    </div>
                    <Badge variant="secondary" className="shrink-0 rounded-full">
                      {t.experiences[index].period}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground">
                    {t.experiences[index].highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-4">
                    {item.tools.map((tool) => (
                      <Badge
                        key={tool}
                        variant="outline"
                        className="rounded-full"
                      >
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}

            <Card className="border-border/70 bg-card/60 dark:border-white/10 dark:bg-white/5 dark:backdrop-blur dark:shadow-[0_0_32px_rgba(139,92,246,0.12)]">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle className="text-lg">{t.education.degree}</CardTitle>
                    <CardDescription className="mt-1">
                      {education.place}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="shrink-0 rounded-full">
                    {t.education.period}
                  </Badge>
                </div>
              </CardHeader>
            </Card>
          </div>
          </Parallax>
        </section>
        </Reveal>

        <Separator />

        {/* Skills */}
        <Reveal>
        <section id="skills" className="relative space-y-8 py-20">
          <Parallax
            speed={-0.1}
            className="pointer-events-none absolute inset-0 overflow-hidden"
            innerClassName="relative h-full"
          >
            <div className="absolute -left-28 top-24 h-80 w-80 rounded-full bg-violet-400/25 blur-3xl dark:bg-violet-600/20" />
            <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl dark:bg-fuchsia-600/15" />
          </Parallax>
          <Parallax
            axis="x"
            speed={-0.14}
            className="pointer-events-none absolute inset-x-0 top-2 overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="text-outline block select-none whitespace-nowrap pl-4 text-[6rem] font-bold leading-none sm:text-[9rem]"
            >
              SKILLS
            </span>
          </Parallax>
          <Parallax speed={0.05} className="relative">
          <div className="max-w-2xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300">
              {t.skills.eyebrow}
            </p>
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500" />
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              {t.skills.heading}
            </h2>
            <p className="leading-8 text-muted-foreground">{t.skills.intro}</p>
          </div>
          </Parallax>

          <div className="relative grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Parallax
                key={t.skills.groups[index]}
                speed={index % 2 === 0 ? 0.07 : -0.05}
                className="h-full"
                innerClassName="h-full"
              >
              <div className="h-full space-y-3 rounded-2xl border border-border/70 bg-card/60 p-5 backdrop-blur transition-shadow duration-200 hover:shadow-[0_12px_36px_rgba(139,92,246,0.2)] dark:border-white/10 dark:bg-white/5">
                <div
                  className={cn(
                    "h-1.5 w-12 rounded-full bg-gradient-to-r",
                    group.gradient,
                  )}
                />
                <h3
                  className={cn(
                    "text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground",
                    group.accent,
                  )}
                >
                  {t.skills.groups[index]}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className={cn(
                        "rounded-full px-3 py-1.5 text-sm font-medium transition-transform duration-200 hover:scale-105",
                        group.badge,
                      )}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
              </Parallax>
            ))}
          </div>
        </section>
        </Reveal>

        <Separator />

        {/* Projects */}
        <Reveal>
        <section id="projects" className="relative space-y-8 py-20">
          <Parallax
            speed={-0.11}
            className="pointer-events-none absolute inset-0 overflow-hidden"
            innerClassName="relative h-full"
          >
            <div className="absolute -right-28 top-32 h-80 w-80 rounded-full bg-amber-300/25 blur-3xl dark:bg-amber-500/15" />
            <div className="absolute -left-24 bottom-10 h-72 w-72 rounded-full bg-pink-400/20 blur-3xl dark:bg-pink-600/15" />
          </Parallax>
          <Parallax
            axis="x"
            speed={0.15}
            className="pointer-events-none absolute inset-x-0 top-2 overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="text-outline block select-none whitespace-nowrap pr-4 text-right text-[6rem] font-bold leading-none sm:text-[9rem]"
            >
              WORK
            </span>
          </Parallax>
          <Parallax speed={0.04} className="relative">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl space-y-4">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-amber-600 dark:text-amber-300">
                {t.projects.eyebrow}
              </p>
              <div className="h-1 w-16 rounded-full bg-gradient-to-r from-amber-400 to-pink-500" />
              <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                {t.projects.heading}
              </h2>
              <p className="leading-8 text-muted-foreground">
                {t.projects.intro}
              </p>
            </div>
          </div>
          </Parallax>

          <div className="relative grid gap-6 md:grid-cols-3">
            {projects.map((project, index) => (
              <Parallax
                key={t.projects.items[index].title}
                speed={
                  projectParallaxSpeeds[
                    index % projectParallaxSpeeds.length
                  ]
                }
                className="h-full"
                innerClassName="h-full"
              >
              <Card className="group h-full border-border/70 bg-card/60 dark:border-white/10 dark:bg-white/5 dark:backdrop-blur dark:shadow-[0_0_32px_rgba(139,92,246,0.12)] transition-all duration-200 hover:-translate-y-1 hover:border-violet-400/60 hover:shadow-[0_12px_40px_rgba(139,92,246,0.25)] dark:hover:shadow-[0_0_36px_rgba(139,92,246,0.4)]">
                <div
                  className={cn(
                    "h-1.5 w-full bg-gradient-to-r",
                    project.gradient,
                  )}
                />
                <CardHeader className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md ring-1 ring-white/20",
                        project.gradient,
                      )}
                    >
                      <Sparkles className="size-5" />
                    </div>
                    <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </div>
                  <CardTitle className="text-xl leading-snug">
                    {t.projects.items[index].title}
                  </CardTitle>
                  <CardDescription className="leading-7">
                    {t.projects.items[index].description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-full"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
              </Parallax>
            ))}
          </div>
        </section>
        </Reveal>

        <Separator />

        {/* Contact */}
        <Reveal>
        <section id="contact" className="relative py-20">
          <Parallax
            speed={-0.13}
            className="pointer-events-none absolute inset-0 overflow-hidden"
            innerClassName="relative h-full"
          >
            <div className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-pink-400/25 blur-3xl dark:bg-pink-600/20" />
            <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-cyan-400/25 blur-3xl dark:bg-cyan-500/20" />
          </Parallax>
          <Parallax
            axis="x"
            speed={-0.15}
            className="pointer-events-none absolute inset-x-0 top-2 overflow-hidden"
          >
            <span
              aria-hidden="true"
              className="text-outline block select-none whitespace-nowrap pl-4 text-[6rem] font-bold leading-none sm:text-[9rem]"
            >
              HELLO
            </span>
          </Parallax>
          <Parallax speed={-0.04} className="relative">
          <Card className="border-border/70 bg-gradient-to-br from-card to-muted/30 dark:border-white/10 dark:from-violet-500/15 dark:to-cyan-500/10 dark:shadow-[0_0_48px_rgba(139,92,246,0.2)]">
            <CardContent className="flex flex-col gap-6 p-8 md:flex-row md:items-center md:justify-between md:p-10">
              <div className="max-w-2xl space-y-3">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-fuchsia-600 dark:text-fuchsia-300">
                  {t.contact.eyebrow}
                </p>
                <div className="h-1 w-16 rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400" />
                <h2 className="text-balance text-3xl font-semibold tracking-tight">
                  {t.contact.heading}
                </h2>
                <p className="leading-8 text-muted-foreground">
                  {t.contact.para}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
                <a
                  href={`mailto:${EMAIL}`}
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 px-6 text-white hover:opacity-90 dark:shadow-[0_0_28px_rgba(168,85,247,0.45)]"
                  )}
                >
                  <Mail className="size-4" />
                  {t.contact.emailCta}
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-full px-6"
                  )}
                >
                  <LinkedInIcon className="size-4" />
                  LinkedIn
                </a>
                <a
                  href={CV_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-full px-6"
                  )}
                >
                  <FileText className="size-4" />
                  {t.hero.viewCv}
                </a>
                <a
                  href={CV_PATH}
                  download="Suryo-Hastomo-CV.pdf"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-full px-6"
                  )}
                >
                  <Download className="size-4" />
                  {t.hero.downloadCv}
                </a>
              </div>
            </CardContent>
          </Card>
          </Parallax>
        </section>
        </Reveal>
      </main>

      <footer className="border-t border-border/60 dark:border-white/10">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-violet-500/60 to-transparent" />
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
          <p>
            © 2026 Suryo Hastomo. {t.footer.builtWith}
          </p>
          <div className="flex items-center gap-4">
            <a href="#home" className="transition-colors hover:text-foreground">
              {t.footer.backToTop}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
