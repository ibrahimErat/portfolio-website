import { SieveGrid } from "@/components/sieve-grid";
import { about, education, experience, profile, projects, skills } from "@/lib/content";

const nav = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#cv", label: "CV" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <div className="mx-auto max-w-5xl px-5 sm:px-8">
      <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 py-6">
        <p className="font-display text-lg font-bold">{profile.name}</p>
        <nav aria-label="Sections">
          <ul className="flex gap-5 sm:gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="inline-block py-1 hover:underline hover:underline-offset-4">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section
          id="about"
          className="grid items-start gap-12 pt-10 pb-20 md:grid-cols-[1.15fr_1fr] md:gap-16 md:pt-16"
        >
          <div>
            <h1 className="text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
              {profile.name}
            </h1>
            <p className="mt-4 text-xl font-medium">{profile.role}</p>
            <p className="mt-6 max-w-prose text-lg leading-relaxed">{profile.intro}</p>
            {about.map((text) => (
              <p key={text} className="mt-4 max-w-prose leading-relaxed text-muted">
                {text}
              </p>
            ))}
          </div>
          <SieveGrid />
        </section>

        <section id="projects" className="border-t border-line py-16">
          <h2 className="text-3xl font-bold tracking-tight">Projects</h2>
          <ul className="mt-10 space-y-14">
            {projects.map((project) => (
              <li
                key={project.title}
                className="grid gap-x-10 gap-y-4 md:grid-cols-[1fr_1.6fr]"
              >
                <div>
                  <div aria-hidden="true" className={`mb-4 h-1.5 w-12 rounded-full bar-${project.factor}`} />
                  <h3 className="text-2xl font-bold leading-tight">{project.title}</h3>
                  <p className="mt-2 text-sm text-muted">{project.period}</p>
                </div>
                <div>
                  <p className="text-lg leading-relaxed">{project.summary}</p>
                  <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted">
                    {project.details.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li key={tag} className={`rounded px-2 py-1 text-sm font-medium tag-${project.factor}`}>
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {project.link && (
                    <p className="mt-5">
                      <a href={project.link} className="text-link font-medium">
                        View {project.title} on GitHub
                      </a>
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="cv" className="border-t border-line py-16">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-3xl font-bold tracking-tight">CV</h2>
            <a
              href={profile.cvFile}
              download
              className="rounded bg-ink px-5 py-3 font-medium text-paper hover:opacity-90"
            >
              Download CV (PDF)
            </a>
          </div>
          <div className="mt-10 grid gap-12 md:grid-cols-[1fr_1.6fr] md:gap-10">
            <div>
              <h3 className="text-xl font-bold">Education</h3>
              {education.map((item) => (
                <div key={item.title} className="mt-4">
                  <p className="font-medium">{item.title}</p>
                  <p className="text-muted">{item.note}</p>
                </div>
              ))}
            </div>
            <div>
              <h3 className="text-xl font-bold">Experience</h3>
              {experience.map((job) => (
                <div key={job.title} className="mt-4">
                  <p className="font-medium">{job.title}, {job.company}</p>
                  <p className="text-muted">{job.note}</p>
                </div>
              ))}
              <h3 className="mt-10 text-xl font-bold">Skills</h3>
              <dl className="mt-4 space-y-4">
                {skills.map((skill) => (
                  <div key={skill.group}>
                    <dt className="font-medium">{skill.group}</dt>
                    <dd className="text-muted">{skill.items}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-line py-16">
          <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-lg">
            {profile.email && (
              <li>
                <a href={`mailto:${profile.email}`} className="text-link">{profile.email}</a>
              </li>
            )}
            <li>
              <a href={profile.linkedin} className="text-link">LinkedIn</a>
            </li>
            <li>
              <a href={profile.github} className="text-link">GitHub</a>
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
