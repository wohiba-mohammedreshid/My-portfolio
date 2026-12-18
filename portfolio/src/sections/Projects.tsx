import type { CSSProperties } from "react";
import { FiArrowUpRight, FiCode, FiGithub } from "react-icons/fi";
import ScrollReveal from "../components/ScrollReveal";
import coffeeShopImage from "../assets/images/image.png";
import miniCalculatorImage from "../assets/images/mini-calc.jpg";
import studentManagementImage from "../assets/SMS.png";
import ecommerceImage from "../assets/e-commerce.png";
import employeeManagementImage from "../assets/EMS.png";

type Project = {
  id: number;
  number: string;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  status: string;
  github?: string;
  live?: string;
  accent: string;
  image?: string;
  imageFit?: "cover" | "contain";
};

type ProjectAccentStyle = CSSProperties & {
  "--project-accent": string;
};

const projects: Project[] = [
  {
    id: 1,
    number: "01",
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce application with backend APIs and a responsive shopping experience.",
    technologies: ["React", "Node.js", "Express", "Vite"],
    category: "Full-Stack Development",
    status: "Completed",
    github: "https://github.com/wohiba-mohammedreshid/My-E-Commerce",
    live: "https://wohiba-mohammedreshid-30y9.onrender.com",
    accent: "#8b5cf6",
    image: ecommerceImage,
  },
  {
    id: 2,
    number: "02",
    title: "Employee Management System",
    description:
      "A management application designed to organize employee information and streamline administrative workflows.",
    technologies: ["Full Stack", "Management System"],
    category: "Web Application",
    status: "Portfolio Project",
    github:
      "https://github.com/wohiba-mohammedreshid/employee-management-system",
    accent: "#0891b2",
    image: employeeManagementImage,
  },
  {
    id: 3,
    number: "03",
    title: "Student Management System",
    description:
      "A multi-role platform for students, teachers, and administrators to manage academic workflows.",
    technologies: ["React", "System Design", "Role-Based Access"],
    category: "Software Engineering",
    status: "In Development",
    github:
      "https://github.com/wohiba-mohammedreshid/Student-management-system",
    accent: "#c026d3",
    image: studentManagementImage,
  },
  {
    id: 4,
    number: "04",
    title: "Miss. W Coffe",
    description:
      "An online coffee shop with a product catalog, ordering, and an admin dashboard.",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    category: "Full-Stack Development",
    status: "Portfolio Project",
    github: "https://github.com/wohiba-mohammedreshid/Miss.W-coffe",
    accent: "#d97706",
    image: coffeeShopImage,
  },
  {
    id: 5,
    number: "05",
    title: "Mini Calculator",
    description:
      "A lightweight calculator app with essential arithmetic operations and a simple interface.",
    technologies: ["JavaScript", "HTML", "CSS"],
    category: "Frontend Development",
    status: "Portfolio Project",
    github: "https://github.com/wohiba-mohammedreshid/mini-Calc.App",
    accent: "#0d9488",
    image: miniCalculatorImage,
    imageFit: "contain",
  },
];

function ProjectCard({ project }: { project: Project }) {
  const statusClass =
    project.status === "Completed"
      ? "project-status--complete"
      : project.status === "In Development"
        ? "project-status--progress"
        : "project-status--showcase";

  return (
    <article
      className="project-card premium-hover"
      style={{ "--project-accent": project.accent } as ProjectAccentStyle}
    >
      <div className="project-art">
        <div className="project-art-glow" aria-hidden="true" />
        {project.image ? (
          <img
            className={`project-art-image${project.imageFit === "contain" ? " project-art-image--contain" : ""}`}
            src={project.image}
            alt=""
          />
        ) : (
          <FiCode className="project-art-icon" aria-hidden="true" />
        )}
        <span className="project-category">{project.category}</span>
        <span className="project-number" aria-hidden="true">
          {project.number}
        </span>
      </div>

      <div className="project-card-content">
        <div className="project-meta">
          <span className={`project-status ${statusClass}`}>
            <span aria-hidden="true" />
            {project.status}
          </span>
          <span className="project-meta-number">Project {project.number}</span>
        </div>

        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <ul className="project-technologies" aria-label="Technologies">
          {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>

        <div className="project-card-links">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub aria-hidden="true" />
              Source code
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
            >
              Live demo
              <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
          {!project.github && !project.live && (
            <span className="project-coming-soon">Case study coming soon</span>
          )}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <section
      id="projects"
      className="home-section projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="home-section-inner">
        <ScrollReveal>
          <div className="projects-heading">
            <p className="home-section-label">03 / Selected work</p>
            <h2 id="projects-heading" className="home-section-title">
              Featured <span className="projects-gradient">Projects.</span>
            </h2>
            <p className="projects-intro">
              A selection of applications and systems I&apos;ve built or am
              currently developing.
            </p>
          </div>
        </ScrollReveal>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <ScrollReveal
              key={project.id}
              delay={Math.min(index * 0.1, 0.2)}
              className="project-reveal"
            >
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
