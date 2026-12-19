import {
  FiArrowDown,
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMapPin,
} from "react-icons/fi";
import { ThemeToggle } from "@/components/theme-toggle";
import { EmailDropdown } from "@/components/EmailDropdown";
import { FlagshipCard } from "@/components/FlagshipCard";
import { AcademicSection } from "@/components/AcademicSection";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import { coreStack, profile, timeline } from "@/data/portfolio";
import {
  academicProjects,
  flagshipProjects,
  publicProjects,
} from "@/data/projects-meta";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Minimal Header */}
      <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <a
            href="#"
            className="font-display font-bold text-base tracking-tight text-foreground"
          >
            O&apos;Neil<span className="text-accent">.</span>
          </a>

          <nav className="flex items-center gap-5 sm:gap-7 text-sm text-muted-foreground">
            <a href="#work" className="hover:text-foreground transition-colors">
              Work
            </a>
            <a href="#about" className="hover:text-foreground transition-colors">
              About
            </a>
            <a href="#contact" className="hover:text-foreground transition-colors">
              Contact
            </a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="grow max-w-5xl w-full mx-auto px-5 sm:px-8 py-14 sm:py-20 flex flex-col gap-24">
        {/* Hero */}
        <section className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-accent mb-4">
            {profile.role} · {profile.location}
          </p>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] text-foreground mb-5">
            Simple, fast web apps built with care.
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
            I&apos;m O&apos;Neil Obidiaso, a junior frontend engineer based in
            Oldbury. I build clean, responsive web apps with React, Next.js,
            TypeScript, and Tailwind CSS.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-foreground text-background text-sm font-medium hover:opacity-90 transition-opacity"
            >
              View Work
              <FiArrowDown className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-card hover:bg-card-hover text-sm font-medium text-foreground transition-colors"
            >
              View CV
              <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-1 ml-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <FiGithub className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              >
                <FiLinkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <EmailDropdown
                email={profile.email}
                variant="ghost"
                size="sm"
                className="w-9 h-9 p-0 rounded-lg"
                showText={false}
              />
            </div>
          </div>
        </section>

        {/* Flagship Work */}
        <section id="work" className="scroll-mt-24 space-y-6">
          <div className="flex items-baseline justify-between border-b border-border pb-3">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Featured Projects
            </h2>
            <span className="text-xs font-mono text-muted-foreground">
              Live previews &amp; screenshots
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {flagshipProjects.map((project) => (
              <FlagshipCard key={project.id} project={project} />
            ))}
          </div>
        </section>

        {/* Selected Public Projects */}
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-border pb-3">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Public Projects
            </h2>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors"
            >
              github.com/oneilh
              <FiArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {publicProjects.map((project) => (
              <a
                key={project.id}
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col p-5 rounded-xl border border-border bg-card hover:border-foreground/25 transition-colors"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-base font-bold text-foreground group-hover:text-accent transition-colors">
                    {project.name}
                  </h3>
                  <FiArrowUpRight
                    className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4 grow">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* School & Archived Work (Collapsible) */}
        <AcademicSection projects={academicProjects} />

        {/* About & Experience */}
        <section id="about" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-12 gap-10 pt-4 border-t border-border">
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-4">
              <ProfileAvatar />
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground">
                  About
                </h2>
                <p className="text-xs font-mono text-muted-foreground">
                  {profile.name} · {profile.location}
                </p>
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed">
              I&apos;m a junior frontend engineer based in {profile.location}. I
              co-founded Cybite Academy, where I taught around 50 students, and
              graduated with First Class Honours in IT and Business Information
              Systems. I focus on clean UI, fast performance, and building
              things that are simple to use.
            </p>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2.5">
                Core Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {coreStack.map((item) => (
                  <span
                    key={item}
                    className="text-xs font-mono px-2.5 py-1 rounded-md border border-border bg-card text-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
              Experience &amp; Education
            </h3>
            <div className="divide-y divide-border rounded-xl border border-border bg-card">
              {timeline.map((item) => (
                <div key={item.title} className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                    <h4 className="text-sm font-bold text-foreground">
                      {item.title}
                    </h4>
                    <span className="text-xs font-mono text-muted-foreground">
                      {item.date}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-accent mb-1.5">
                    {item.role}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="scroll-mt-24 pt-12 border-t border-border flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              Get in touch
            </h2>
            <p className="text-sm text-muted-foreground">
              Open to junior frontend engineering roles in the UK.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-mono text-muted-foreground pt-1">
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin className="w-3.5 h-3.5" aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <EmailDropdown
              email={profile.email}
              variant="primary"
              size="md"
              className="gap-2"
              showText={true}
            />
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-card hover:bg-card-hover text-sm font-medium text-foreground transition-colors"
            >
              <FiLinkedin className="w-4 h-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border bg-card hover:bg-card-hover text-sm font-medium text-foreground transition-colors"
            >
              View CV
              <FiArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
