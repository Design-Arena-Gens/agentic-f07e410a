import Image from "next/image";
import Link from "next/link";
import {
  profile,
  projects,
  timeline,
  certifications,
  connections,
  skillCategories,
} from "@/data/profile";

const navItems = [
  { id: "manifesto", label: "Manifesto" },
  { id: "trajectory", label: "Trajectory" },
  { id: "work", label: "Signature Work" },
  { id: "skills", label: "Stacks" },
  { id: "certifications", label: "Proof" },
  { id: "connect", label: "Connect" },
];

const arrowIcon = (
  <svg
    className="size-4"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M7 17L17 7" />
    <path d="M8 7H17V16" />
  </svg>
);

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <div className="aurora" />
      <div className="grid-overlay" />

      <FloatingNav />

      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 pb-32 pt-32 sm:px-10 lg:px-14">
        <header
          id="manifesto"
          className="relative overflow-hidden rounded-3xl border border-white/5 bg-white/5 p-8 sm:p-10 lg:p-14"
          style={{
            background:
              "linear-gradient(140deg, rgba(15,23,42,0.88), rgba(30,41,59,0.58) 60%, rgba(15,23,42,0.92))",
            boxShadow:
              "0 40px 120px rgba(59, 130, 246, 0.15), inset 0 0 0 1px rgba(148, 163, 184, 0.12)",
          }}
        >
          <div className="absolute -right-32 top-10 hidden h-72 w-72 rounded-full bg-cyan-400/25 blur-3xl lg:block" />
          <div className="absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-violet-500/25 blur-3xl" />
          <div className="relative flex flex-col gap-10 lg:flex-row lg:items-start">
            <div className="flex-1 space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-200/90">
                {profile.location} ・ {profile.focusAreas[0]}
              </span>
              <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-slate-50 sm:text-5xl lg:text-6xl">
                {profile.name}
                <span className="block text-lg font-light uppercase tracking-[0.38em] text-slate-300/80 sm:text-xl">
                  {profile.tagline}
                </span>
              </h1>
              <div className="space-y-5 text-lg leading-relaxed text-slate-200/90 sm:text-xl">
                {profile.bio.map((sentence) => (
                  <p key={sentence}>{sentence}</p>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {profile.focusAreas.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-200/80 transition hover:border-white/40 hover:bg-white/20"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <Link
                  href="#work"
                  className="group relative inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-sm font-medium uppercase tracking-[0.3em] text-slate-900 transition duration-300 hover:gap-4"
                >
                  Witness the build
                  <span className="text-slate-900 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">
                    {arrowIcon}
                  </span>
                </Link>
                <Link
                  href={connections.socials[1].url}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm uppercase tracking-[0.32em] text-slate-200/80 transition hover:border-white/40 hover:bg-white/10"
                >
                  LinkedIn
                  <span className="text-slate-200">{arrowIcon}</span>
                </Link>
              </div>
            </div>
            <aside className="relative w-full max-w-sm shrink-0 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur lg:w-80">
              <div className="absolute inset-x-6 -top-6 h-12 rounded-full bg-gradient-to-r from-cyan-400/50 via-emerald-400/50 to-violet-500/50 blur-lg" />
              <div className="relative flex flex-col items-center gap-5">
                <div className="relative">
                  <span className="glow-ring" />
                  <Image
                    src={profile.avatar}
                    alt={profile.name}
                    width={180}
                    height={180}
                    className="size-36 rounded-full border border-white/30 object-cover shadow-[0_20px_60px_rgba(59,130,246,0.25)]"
                    priority
                  />
                </div>
                <p className="text-center text-sm text-slate-200/70">
                  {profile.quote}
                </p>
                <div className="grid w-full grid-cols-2 gap-4 text-center text-sm uppercase tracking-[0.32em] text-slate-300/70">
                  {profile.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-white/10 bg-white/5 px-3 py-5"
                    >
                      <div className="text-2xl font-semibold text-white">
                        {stat.value}
                      </div>
                      <div className="mt-2 text-[0.65rem] tracking-[0.35em] text-slate-400">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href={`mailto:${connections.email}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.38em] text-slate-100 transition hover:border-white/50 hover:bg-white/10"
                >
                  Email Gautham
                  <span className="translate-x-0 text-slate-100 transition-transform group-hover:translate-x-1">
                    {arrowIcon}
                  </span>
                </Link>
              </div>
            </aside>
          </div>
        </header>

        <section id="trajectory" className="relative flex flex-col gap-10">
          <SectionLabel title="Trajectory" subtitle="The inflection points" />
          <div className="relative">
            <span className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-400/60 via-white/40 to-transparent sm:block" />
            <div className="space-y-10">
              {timeline.map((moment, index) => (
                <article
                  key={moment.title}
                  className="relative grid gap-5 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-white/25 sm:grid-cols-[auto,1fr] sm:gap-10 sm:p-8"
                >
                  <div className="flex items-center gap-4">
                    <span className="hidden size-4 rounded-full border border-cyan-200/50 bg-cyan-500/60 shadow-[0_0_20px_rgba(34,211,238,0.5)] sm:block" />
                    <span className="text-sm uppercase tracking-[0.3em] text-slate-300/70">
                      {moment.year}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-xl font-semibold text-slate-50 sm:text-2xl">
                      {moment.title}
                    </h3>
                    <p className="text-base leading-relaxed text-slate-200/80">
                      {moment.description}
                    </p>
                    <div className="absolute inset-0 -z-10 rounded-3xl opacity-0 transition duration-300 hover:opacity-100" />
                    {index === 0 && (
                      <div className="pointer-events-none absolute -right-6 top-1/2 hidden h-20 w-20 -translate-y-1/2 rounded-full border border-white/10 bg-cyan-400/10 blur-3xl sm:block" />
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="relative flex flex-col gap-10">
          <SectionLabel title="Signature Work" subtitle="Make it unforgettable" />
          <div className="grid gap-8 lg:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[rgba(13,20,38,0.9)] p-8 transition duration-500 hover:-translate-y-2 hover:border-white/30 hover:bg-[rgba(20,30,55,0.88)]"
              >
                <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br from-cyan-400/20 via-violet-500/20 to-transparent blur-3xl transition duration-500 group-hover:scale-110" />
                <div className="relative flex h-full flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <Link
                      href={project.link}
                      target="_blank"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs uppercase tracking-[0.32em] text-slate-200/80 transition hover:border-white/40 hover:bg-white/10"
                    >
                      Explore
                      <span>{arrowIcon}</span>
                    </Link>
                  </div>
                  <p className="text-sm uppercase tracking-[0.35em] text-slate-300/70">
                    {project.headline}
                  </p>
                  <p className="text-base leading-relaxed text-slate-200/85">
                    {project.description}
                  </p>
                  <div className="grid gap-4 text-sm sm:grid-cols-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-slate-200/80"
                      >
                        <div className="text-xl font-semibold text-white">
                          {metric.value}
                        </div>
                        <div className="mt-1 text-[0.68rem] uppercase tracking-[0.28em] text-slate-300/70">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto flex flex-wrap gap-3 text-xs uppercase tracking-[0.32em] text-slate-300/80">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/15 bg-white/5 px-3 py-2"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="relative flex flex-col gap-10">
          <SectionLabel title="Stacks" subtitle="Craft + Execution" />
          <div className="grid gap-8 md:grid-cols-2">
            {skillCategories.map((category) => (
              <div
                key={category.label}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <h3 className="text-lg font-semibold uppercase tracking-[0.28em] text-slate-200">
                  {category.label}
                </h3>
                <div className="mt-5 flex flex-wrap gap-3 text-sm uppercase tracking-[0.24em] text-slate-300/70">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/15 bg-white/5 px-3 py-2"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="certifications" className="relative flex flex-col gap-10">
          <SectionLabel title="Proof" subtitle="Credentials that back the craft" />
          <div className="grid gap-6 lg:grid-cols-2">
            {certifications.map((cert) => (
              <Link
                key={cert.title}
                href={cert.link}
                target="_blank"
                className="group relative flex flex-col gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/10"
              >
                <p className="text-xs uppercase tracking-[0.32em] text-slate-300/70">
                  {cert.issuer}
                </p>
                <h3 className="text-xl font-semibold text-white">
                  {cert.title}
                </h3>
                <span className="mt-2 inline-flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-cyan-200/90 opacity-0 transition group-hover:opacity-100">
                  View credential {arrowIcon}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section
          id="connect"
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/20 via-cyan-400/15 to-emerald-400/15 p-10 text-center backdrop-blur"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.25),transparent_60%)]" />
          <div className="relative space-y-6">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-200/70">
              Let&apos;s build something unforgettable
            </p>
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">
              The next breakthrough is one message away.
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-200/80">
              Whether it&apos;s architecting resilient ML systems, crafting AI-first product
              experiences, or turning raw data into narrative dashboards — I&apos;m ready
              to help teams move from idea to impact.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href={`mailto:${connections.email}`}
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.32em] text-slate-900 transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_rgba(59,130,246,0.35)]"
              >
                Start a conversation
                <span className="text-slate-900">{arrowIcon}</span>
              </Link>
              {connections.socials.map((social) => (
                <Link
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-xs uppercase tracking-[0.32em] text-slate-200/80 transition hover:border-white/40 hover:bg-white/10"
                >
                  {social.label}
                  <span>{arrowIcon}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function SectionLabel({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-[0.38em] text-slate-400/70">
        {subtitle}
      </p>
      <h2 className="text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
    </div>
  );
}

function FloatingNav() {
  return (
    <nav className="fixed inset-x-0 top-8 z-30 flex justify-center px-4">
      <div className="flex items-center gap-4 rounded-full border border-white/15 bg-white/10 px-5 py-3 text-[0.65rem] uppercase tracking-[0.32em] text-slate-200/70 backdrop-blur-lg">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={`#${item.id}`}
            className="relative px-3 py-1 transition hover:text-white"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
