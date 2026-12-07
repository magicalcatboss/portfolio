import Image from "next/image";
import { Nav } from "@/components/Nav";
import { ArrowUpRight, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { about, education, experience, honors, profile, projects, skills } from "@/content";

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
      {children}
    </li>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  // On mobile the heading sticks to the top while its section scrolls.
  return (
    <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
      <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">{children}</h2>
    </div>
  );
}

function Socials() {
  const links = [
    { href: profile.socials.github, label: "GitHub", Icon: GitHubIcon },
    { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
  ];
  return (
    <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Social media">
      {links.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer noopener"
            aria-label={label}
            title={label}
            className="block text-slate-400 transition hover:text-slate-200"
          >
            <Icon className="h-6 w-6" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 font-sans md:px-12 md:py-20 lg:px-24 lg:py-0">
      <a
        href="#content"
        className="absolute left-0 top-0 block -translate-x-full rounded bg-gradient-to-br from-teal-400 via-blue-500 to-purple-600 px-4 py-3 text-sm font-bold uppercase tracking-widest text-white focus-visible:translate-x-0"
      >
        Skip to content
      </a>

      <div className="lg:flex lg:justify-between lg:gap-4">
        {/* Left: sticky header */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
          <div>
            <div className="flex items-center gap-4">
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={72}
                height={72}
                priority
                className="h-16 w-16 rounded-full object-cover ring-2 ring-slate-200/10 sm:h-[72px] sm:w-[72px]"
              />
              <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
                {profile.name}
              </h1>
            </div>
            <h2 className="mt-4 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
              {profile.title}
            </h2>
            <p className="mt-4 max-w-xs leading-normal">{profile.tagline}</p>

            <Nav />
          </div>
          <Socials />
        </header>

        {/* Right: scrolling content */}
        <main id="content" className="pt-24 lg:w-[52%] lg:py-24">
          {/* About */}
          <section id="about" aria-label="About me" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <SectionHeading>About</SectionHeading>
            <div className="space-y-4">
              {about.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <div className="mt-8 rounded-lg border border-slate-800 bg-slate-800/30 p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-200">
                Current research focus
              </p>
              <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                {profile.focus.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" aria-hidden />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Experience */}
          <section id="experience" aria-label="Work and research experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <SectionHeading>Experience</SectionHeading>
            <ol className="group/list">
              {experience.map((job) => (
                <li key={`${job.org}-${job.start}`} className="mb-12">
                  <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                    <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                      {job.start} — {job.end}
                    </header>
                    <div className="z-10 sm:col-span-6">
                      <h3 className="font-medium leading-snug text-slate-200">
                        {job.href ? (
                          <a
                            href={job.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                          >
                            <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                            <span>
                              {job.role} · {job.org}
                              <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none" />
                            </span>
                          </a>
                        ) : (
                          <span className="text-base">
                            {job.role} · {job.org}
                          </span>
                        )}
                      </h3>
                      {job.highlight && (
                        <p className="mt-1 text-sm font-medium text-teal-300">{job.highlight}</p>
                      )}
                      <ul className="mt-2 space-y-2 text-sm leading-normal">
                        {job.bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                      <ul className="mt-2 flex flex-wrap gap-2" aria-label="Technologies used">
                        {job.tags.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Projects */}
          <section id="projects" aria-label="Selected projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <SectionHeading>Projects</SectionHeading>
            <ul className="group/list">
              {projects.map((p) => (
                <li key={p.title} className="mb-12">
                  <div className="group relative grid gap-2 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                    <div className="z-10 order-2 sm:col-span-6">
                      <h3>
                        {p.href ? (
                          <a
                            href={p.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${p.title} (opens in a new tab)`}
                            className="group/link inline-flex items-baseline text-base font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
                          >
                            <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                            <span>
                              {p.title}
                              <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none" />
                            </span>
                          </a>
                        ) : (
                          <span className="text-base font-medium leading-tight text-slate-200">{p.title}</span>
                        )}
                      </h3>
                      <p className="mt-2 text-sm leading-normal">{p.summary}</p>
                      <ul className="mt-2 flex flex-wrap gap-2" aria-label="Technologies used">
                        {p.tags.map((t) => (
                          <Tag key={t}>{t}</Tag>
                        ))}
                      </ul>
                    </div>
                    <div className="z-10 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 order-1 sm:col-span-2">
                      {p.date}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-baseline font-semibold leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300"
            >
              <span className="border-b border-transparent pb-px transition group-hover:border-teal-300 motion-reduce:transition-none">
                More on GitHub
              </span>
              <ArrowUpRight className="ml-1 inline-block h-4 w-4 shrink-0 translate-y-px transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 motion-reduce:transition-none" />
            </a>
          </section>

          {/* Education & honors */}
          <section id="education" aria-label="Education and honors" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24">
            <SectionHeading>Education</SectionHeading>
            <div className="grid sm:grid-cols-8 sm:gap-8 md:gap-4">
              <div className="mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                {education.date}
              </div>
              <div className="sm:col-span-6">
                <h3 className="text-base font-medium leading-snug text-slate-200">{education.school}</h3>
                <p className="mt-1 text-sm text-slate-300">{education.degree}</p>
                <ul className="mt-2 space-y-1 text-sm leading-normal">
                  {education.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <h3 className="mb-4 mt-12 text-xs font-bold uppercase tracking-widest text-slate-200">Honors</h3>
            <ul className="space-y-4">
              {honors.map((h) => (
                <li key={h.title} className="grid sm:grid-cols-8 sm:gap-8 md:gap-4">
                  <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                    {h.date}
                  </div>
                  <div className="sm:col-span-6">
                    <p className="font-medium text-slate-200">{h.title}</p>
                    <p className="text-sm">{h.org}</p>
                  </div>
                </li>
              ))}
            </ul>

            <h3 className="mb-4 mt-12 text-xs font-bold uppercase tracking-widest text-slate-200">Skills</h3>
            <ul className="flex flex-wrap gap-2" aria-label="Skills">
              {skills.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </ul>
          </section>

          <footer className="max-w-md pb-16 text-sm text-slate-500 sm:pb-0">
            <p>
              Reach me at{" "}
              <a href={`mailto:${profile.email}`} className="font-medium text-slate-400 hover:text-teal-300">
                {profile.email}
              </a>
              .
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}
