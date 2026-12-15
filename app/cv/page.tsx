import type { Metadata } from "next";
import { education, experience, profile, projects, skills } from "@/lib/content";

export const metadata: Metadata = {
  title: `${profile.name}, CV`,
  robots: { index: false },
};

const short = (url: string) => url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Print version of the CV. It is exported to public/ibrahim-erat-cv.pdf. */
export default function CvPage() {
  return (
    <main className="mx-auto max-w-3xl p-8 text-[14px] leading-normal print:max-w-none print:p-0 print:text-[10pt]">
      <h1 className="text-3xl font-bold">{profile.name}</h1>
      <p className="mt-1">{profile.role}</p>
      <p className="mt-2">
        {[profile.email, short(profile.github), short(profile.linkedin)].filter(Boolean).join("  |  ")}
      </p>

      <h2 className="mt-6 print:mt-4 border-b border-current pb-1 text-lg font-bold">Education</h2>
      {education.map((item) => (
        <p key={item.title} className="mt-2">
          <strong>{item.title}</strong>, {item.school}. {item.period}, 2026/2027
        </p>
      ))}

      <h2 className="mt-6 print:mt-4 border-b border-current pb-1 text-lg font-bold">Experience</h2>
      {experience.map((job) => (
        <p key={job.title} className="mt-2">
          <strong>{job.title}</strong>, {job.company}. {job.note}
        </p>
      ))}

      <h2 className="mt-6 print:mt-4 border-b border-current pb-1 text-lg font-bold">Projects</h2>
      {projects.map((project) => (
        <article key={project.title} className="mt-3 break-inside-avoid">
          <h3 className="font-bold">{project.title}</h3>
          <p>{project.year}. {project.context}. {project.tags.join(", ")}</p>
          <ul className="mt-1 list-disc pl-5">
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
        </article>
      ))}

      <h2 className="mt-6 print:mt-4 border-b border-current pb-1 text-lg font-bold">Skills</h2>
      {skills.map((skill) => (
        <p key={skill.group} className="mt-1">
          <strong>{skill.group}:</strong> {skill.items}
        </p>
      ))}
    </main>
  );
}
