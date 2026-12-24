import { useState } from "react";
import { FiCode } from "react-icons/fi";
import ScrollReveal from "../components/ScrollReveal";

const categories = ["All", "Frontend", "Backend", "Databases", "Tools"] as const;
type SkillCategory = (typeof categories)[number];
type Skill = { name: string; category: Exclude<SkillCategory, "All"> };

const skills: Skill[] = [
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Tailwind CSS", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "PostgreSQL", category: "Databases" },
  { name: "MySQL", category: "Databases" },
  { name: "MongoDB", category: "Databases" },
  { name: "Firebase Firestore", category: "Databases" },
  { name: "Git", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "VS Code", category: "Tools" },
  { name: "Postman", category: "Tools" },
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>("All");
  const visibleSkills =
    activeCategory === "All"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="home-section skills-section"
      aria-labelledby="skills-heading"
    >
      <div className="home-section-inner">
        <ScrollReveal>
          <div className="skills-heading">
            <div>
              <p className="home-section-label">02 / Toolkit</p>
              <h2 id="skills-heading" className="home-section-title">
                Tools for <span className="section-gradient">making.</span>
              </h2>
            </div>
            <p>
              Technologies I work with across frontend, backend, databases, and
              development workflows.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="skills-controls">
            <div className="skills-filters" role="group" aria-label="Filter skills">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`skills-filter${activeCategory === category ? " is-active" : ""}`}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
            <p className="skills-count" aria-live="polite">
              {visibleSkills.length}{" "}
              {visibleSkills.length === 1 ? "technology" : "technologies"}
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal className="skills-grid">
          {visibleSkills.map((skill) => (
            <article className="skill-card" key={skill.name}>
              <span className="skill-card-icon" aria-hidden="true">
                <FiCode />
              </span>
              <span className="skill-card-name">{skill.name}</span>
              <span className="skill-card-category">{skill.category}</span>
            </article>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}

export default Skills;
