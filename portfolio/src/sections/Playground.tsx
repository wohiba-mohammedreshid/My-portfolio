import { FiArrowUpRight } from "react-icons/fi";
import DeveloperTerminal from "../components/DeveloperTerminal";
import ScrollReveal from "../components/ScrollReveal";

const exampleCommands = ["help", "about", "skills", "projects"];

function Playground() {
  return (
    <section
      id="playground"
      className="home-section playground-section"
      aria-labelledby="playground-heading"
    >
      <div className="home-section-inner">
        <ScrollReveal>
          <div className="playground-heading">
            <p className="home-section-label">06 / Interactive playground</p>
            <h2 id="playground-heading" className="home-section-title">
              Let&apos;s get <span className="section-gradient">technical.</span>
            </h2>
            <p>
              Explore my portfolio from a developer&apos;s perspective. Enter
              commands to learn more about my work and experience.
            </p>
          </div>
        </ScrollReveal>

        <div className="playground-layout">
          <ScrollReveal>
            <DeveloperTerminal />
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <div className="playground-aside">
              <p className="playground-aside-label">A little interaction</p>
              <h3>Not your average portfolio.</h3>
              <p>
                This small terminal demonstrates how functionality, thoughtful
                design, and a playful experience can work together.
              </p>
              <p className="playground-hint">Try one of these commands</p>
              <div className="playground-command-list" aria-label="Example commands">
                {exampleCommands.map((command) => (
                  <span key={command}>
                    {command}
                    <FiArrowUpRight aria-hidden="true" />
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default Playground;
