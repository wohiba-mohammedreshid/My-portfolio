import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import ScrollReveal from "./ScrollReveal";

function GitHubProfile() {
  return (
    <section
      className="home-section github-section"
      aria-labelledby="github-heading"
    >
      <div className="home-section-inner">
        <ScrollReveal>
          <div className="github-panel">
            <div className="github-panel-glow" aria-hidden="true" />
            <div className="github-panel-content">
              <p className="home-section-label">05 / GitHub</p>
              <FiGithub className="github-panel-icon" aria-hidden="true" />
              <h2 id="github-heading" className="home-section-title">
                Explore my code.
              </h2>
              <p className="github-panel-copy">
                Browse my repositories, projects, and ongoing software
                engineering work on GitHub.
              </p>
              <a
                className="github-panel-link"
                href="https://github.com/wohiba-mohammedreshid"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit GitHub profile
                <FiArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

export default GitHubProfile;
