import { Bookshelf } from "@/components/bookshelf";
import { ProjectVisual } from "@/components/project-visuals";
import { about, education, experience, profile, projects, skills } from "@/lib/content";

const nav = ["About", "Projects", "CV", "Contact"];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section
      id={title.toLowerCase()}
      className="grid gap-y-8 border-t border-line py-14 first:border-t-0 md:grid-cols-[1fr_2.5fr] md:gap-x-10 md:py-20"
    >
      <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function Row({ title, detail, period }: { title: string; detail: string; period: string }) {
  return (
    <li className="flex flex-wrap items-baseline justify-between gap-x-8 py-3">
      <div>
        <p className="font-medium">{title}</p>
        <p className="text-muted">{detail}</p>
      </div>
      <p className="text-muted tabular-nums">{period}</p>
    </li>
  );
}

const container = "mx-auto max-w-[72rem] px-5 sm:px-10";

export default function Home() {
  return (
    <>
      <header className="bg-mint text-green">
        <nav aria-label="Sections" className={`${container} py-7`}>
          <ul className="flex gap-6 font-medium sm:gap-8">
            {nav.map((label) => (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase()}`}
                  className="inline-block py-1 underline-offset-[6px] hover:underline"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={container}>
          <h1 className="max-w-[24ch] pt-10 pb-14 text-[clamp(2.25rem,6vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-pretty sm:pt-16 sm:pb-20">
            {profile.intro}
          </h1>
        </div>
        <Bookshelf />
      </header>

      <main className="text-[1.0625rem] leading-relaxed">
        <div className={container}>
        <Section title="About">
          <div className="max-w-[62ch] space-y-5">
            {about.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </Section>

        <section id="projects" className="border-t border-line py-14 md:py-20">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Projects</h2>
          <ul className="mt-10 grid gap-x-10 gap-y-16 md:grid-cols-2">
            {projects.map((project) => (
              <li key={project.title}>
                <ProjectVisual name={project.visual} />
                <div className="mt-6 flex items-baseline justify-between gap-6">
                  <h3 className="text-2xl font-semibold leading-snug tracking-[-0.02em]">
                    {project.title}
                  </h3>
                  <p className="text-muted tabular-nums">{project.year}</p>
                </div>
                <p className="mt-2">{project.summary}</p>
                <p className="mt-3 text-muted">{project.details.join(" ")}</p>
                <p className="mt-4 text-[0.9375rem] text-muted">
                  {project.context}. {project.tags.join(", ")}.
                </p>
                {project.link && (
                  <p className="mt-3">
                    <a
                      href={project.link}
                      aria-label={`Code for ${project.title} on GitHub`}
                      className="link font-medium"
                    >
                      Code on GitHub
                    </a>
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <Section title="CV">
          <a href={profile.cvFile} download className="link">
            Download as PDF
          </a>
          <h3 className="mt-12 text-muted">Experience</h3>
          <ul className="mt-2 divide-y divide-line">
            {experience.map((job) => (
              <Row key={job.title} title={job.title} detail={job.company} period={job.period} />
            ))}
          </ul>
          <h3 className="mt-12 text-muted">Education</h3>
          <ul className="mt-2">
            {education.map((item) => (
              <Row key={item.title} title={item.title} detail={item.school} period={item.period} />
            ))}
          </ul>
          <h3 className="mt-12 text-muted">Skills</h3>
          <dl className="mt-2 divide-y divide-line">
            {skills.map((skill) => (
              <div key={skill.group} className="grid py-3 sm:grid-cols-[1fr_2fr] sm:gap-x-8">
                <dt className="font-medium">{skill.group}</dt>
                <dd className="text-muted">{skill.items}</dd>
              </div>
            ))}
          </dl>
        </Section>
        </div>

        <section id="contact" className="bg-green text-mint">
          <div className={`${container} py-16 sm:py-24`}>
            <h2 className="text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">Contact</h2>
            <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-2xl font-medium tracking-[-0.02em]">
              {profile.email && (
                <li>
                  <a href={`mailto:${profile.email}`} className="link link-light">{profile.email}</a>
                </li>
              )}
              <li>
                <a href={profile.linkedin} className="link link-light">LinkedIn</a>
              </li>
              <li>
                <a href={profile.github} className="link link-light">GitHub</a>
              </li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
