import Image from "next/image";
import type { ComponentPropsWithoutRef } from "react";
import { projects, type Project } from "../data/projects";

const github = "https://github.com/sarthak-wadhawan";
const linkedin = "https://www.linkedin.com/in/sarthak-wadhawan/";
const email = "mailto:sarthakwadhawan@gmail.com";
const resume = "/resume.pdf";

function NewTabLink(props: Omit<ComponentPropsWithoutRef<"a">, "target" | "rel">) {
  return <a {...props} target="_blank" rel="noopener noreferrer" />;
}

const experience = [
  {
    company: "The University of Texas at Arlington",
    role: "Graduate Research & Teaching Assistant",
    dates: "2025–present",
    description: "Benchmarked models for network viewport prediction, maintained CSE servers, and supported three courses.",
  },
  {
    company: "Max Healthcare",
    role: "Technical Product Manager Intern",
    dates: "Jun–Aug 2024",
    description: "Helped ship an internal AI command center and fixed an API integration that corrupted customer records.",
  },
  {
    company: "Holistic Careers",
    role: "Software Engineer, Contract",
    dates: "2023–2024",
    description: "Implemented machine learning algorithms in Python and wrote a data structures and algorithms curriculum.",
  },
  {
    company: "Tech Mahindra",
    role: "Software Engineer Intern",
    dates: "Jan–Aug 2022",
    description: "Built an internal Python and SQL Server tool to consolidate workload and performance data.",
  },
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.12.08 1.72 1.15 1.72 1.15 1 1.72 2.62 1.23 3.26.94.1-.73.39-1.23.71-1.52-2.5-.29-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.15-3.02-.12-.28-.5-1.43.11-2.98 0 0 .94-.3 3.1 1.15a10.8 10.8 0 0 1 5.65 0c2.15-1.45 3.09-1.15 3.09-1.15.61 1.55.23 2.7.11 2.98.72.79 1.15 1.79 1.15 3.02 0 4.32-2.63 5.27-5.15 5.55.4.35.76 1.03.76 2.08v3.12c0 .3.21.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.9 2.5H3.1c-.88 0-1.6.7-1.6 1.57v17.86c0 .87.72 1.57 1.6 1.57h17.8c.88 0 1.6-.7 1.6-1.57V4.07c0-.87-.72-1.57-1.6-1.57ZM7.72 20.38H4.61V10.34h3.11v10.04ZM6.17 8.96a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6Zm13.21 11.42h-3.1V15.5c0-1.17-.02-2.67-1.63-2.67-1.63 0-1.88 1.27-1.88 2.59v4.96H9.66V10.34h2.98v1.37h.04a3.27 3.27 0 0 1 2.95-1.62c3.16 0 3.75 2.08 3.75 4.78v5.51Z" />
    </svg>
  );
}

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={diagonal ? "M4 12 12 4M5 4h7v7" : "M3 8h10M9 4l4 4-4 4"}
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ProjectCard({ project, eager }: { project: Project; eager: boolean }) {
  return (
    <article className="project">
      <NewTabLink className="project-main" href={project.demo ?? project.repository}>
        <div className="project-image">
          <Image src={project.preview} alt="" width={560} height={350} loading={eager ? "eager" : "lazy"} unoptimized />
        </div>
        <h3>
          {project.title}
          <Arrow diagonal />
        </h3>
      </NewTabLink>
      <p>{project.description}</p>
      {(project.demo || project.screenshot) && (
        <div className="project-links">
          {project.demo && <NewTabLink href={project.repository} aria-label={`${project.title} on GitHub`}>GitHub</NewTabLink>}
          {project.screenshot && (
            <NewTabLink href={project.screenshot} aria-label={`${project.title} screenshot`}>Screenshot</NewTabLink>
          )}
        </div>
      )}
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className="header">
        <nav className="wrap header-inner" aria-label="Main navigation">
          <NewTabLink className="home-link" href="#top">Home</NewTabLink>
          <div className="header-links">
            <NewTabLink className="social-link" href={github} aria-label="GitHub"><GitHubIcon /></NewTabLink>
            <NewTabLink className="social-link" href={linkedin} aria-label="LinkedIn"><LinkedInIcon /></NewTabLink>
            <span className="header-divider" aria-hidden="true" />
            <NewTabLink className="resume-link" href={resume}>Résumé</NewTabLink>
          </div>
        </nav>
      </header>

      <main id="main" className="wrap">
        <section className="intro" id="top" aria-labelledby="name">
          <h1 id="name">Sarthak Wadhawan</h1>
          <p>
            I’m a software engineer and graduate researcher in Arlington, Texas.
            I build web apps and work on machine learning and market research.
          </p>
        </section>

        <section className="projects" aria-labelledby="projects-title">
          <h2 id="projects-title">Projects</h2>
          <div className="project-grid">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} eager={index < 2} />
            ))}
          </div>
        </section>

        <section className="experience" aria-labelledby="experience-title">
          <h2 id="experience-title">Experience</h2>
          <ul>
            {experience.map(({ company, role, dates, description }) => (
              <li key={company}>
                <div className="experience-top">
                  <h3>{company}</h3>
                  <span>{dates}</span>
                </div>
                <p className="experience-role">{role}</p>
                <p className="experience-description">{description}</p>
              </li>
            ))}
          </ul>
        </section>

        <footer className="footer">
          <div>
            <h2>Contact</h2>
            <a href={email}>sarthakwadhawan@gmail.com</a>
          </div>
          <a className="download-link" href={resume} download="Sarthak_Wadhawan_Resume.pdf">
            Download résumé <Arrow />
          </a>
        </footer>
      </main>
    </>
  );
}
