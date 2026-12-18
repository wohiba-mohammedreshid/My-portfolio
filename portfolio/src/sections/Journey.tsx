import { FiAward, FiBookOpen, FiCode } from "react-icons/fi";
import ScrollReveal from "../components/ScrollReveal";

const milestones = [
  {
    title: "Software Engineering",
    organization: "Haramaya University",
    period: "Ongoing",
    icon: FiBookOpen,
    description:
      "Pursuing a BSc in Software Engineering, building knowledge in software design, programming, and system development.",
  },
  {
    title: "Full-Stack Development Projects",
    organization: "Personal projects",
    period: "Ongoing",
    icon: FiCode,
    description:
      "Developing web applications including an e-commerce platform and employee and student management systems.",
  },
  {
    title: "Cursor Hackathon",
    organization: "Eastern Ethiopia",
    period: "2026",
    icon: FiAward,
    description:
      "Participated in a Cursor hackathon, gaining experience in collaborative development and problem-solving.",
  },
];

function Journey() {
  return (
    <section
      id="journey"
      className="home-section journey-section"
      aria-labelledby="journey-heading"
    >
      <div className="home-section-inner">
        <ScrollReveal>
          <p className="home-section-label">04 / My journey</p>
          <h2 id="journey-heading" className="home-section-title">
            Learning by <span className="section-gradient">building.</span>
          </h2>
        </ScrollReveal>

        <div className="journey-track">
          {milestones.map(
            (
              { title, organization, period, icon: Icon, description },
              index,
            ) => (
              <ScrollReveal
                key={title}
                className="journey-reveal"
                delay={Math.min(index * 0.1, 0.2)}
              >
                <article className="journey-card">
                  <span className="journey-marker" aria-hidden="true" />
                  <div className="journey-meta">
                    <span className="journey-organization">
                      <Icon aria-hidden="true" />
                      {organization}
                    </span>
                    <span className="journey-period">{period}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              </ScrollReveal>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

export default Journey;
