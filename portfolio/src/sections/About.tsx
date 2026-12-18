import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiBookOpen,
  FiCode,
  FiGithub,
  FiMapPin,
} from "react-icons/fi";
import ScrollReveal from "../components/ScrollReveal";
import profileImage from "../assets/images/photo_2026-06-28_11-55-27.jpg";

const highlights = [
  {
    icon: FiBookOpen,
    title: "Software Engineering",
    description: "BSc student at Haramaya University",
  },
  {
    icon: FiCode,
    title: "Full-stack development",
    description: "Building practical web applications",
  },
  {
    icon: FiMapPin,
    title: "Based in Jimma, Ethiopia",
    description: "Open to remote opportunities",
  },
];

function About() {
  return (
    <section
      id="about"
      className="home-section about-section"
      aria-labelledby="about-heading"
    >
      <div className="home-section-inner">
        <ScrollReveal>
          <div className="about-heading">
            <p className="home-section-label">01 / About me</p>
            <h2 id="about-heading" className="home-section-title">
              Beyond the <span className="section-gradient">code.</span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="about-layout">
          <ScrollReveal>
            <article className="about-profile-card">
              <div className="about-profile-orb" aria-hidden="true" />
              <div className="about-profile-content">
                <img
                  className="about-avatar"
                  src={profileImage}
                  alt="Wohiba Mohammedreshid"
                />
                <p className="about-profile-kicker">Developer profile</p>
                <h3 className="about-profile-name">
                  Wohiba
                  <br />
                  Mohammedreshid
                </h3>
                <p className="about-profile-role">
                  Full-Stack Developer
                  <br />
                  Software Engineering Student
                </p>
                <div className="about-tags" aria-label="Areas of focus">
                  <span>React</span>
                  <span>Node.js</span>
                  <span>Software Engineering</span>
                </div>
                <a
                  className="about-github-link"
                  href="https://github.com/wohiba-mohammedreshid"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FiGithub aria-hidden="true" />
                  Explore my GitHub
                  <FiArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <div className="about-story">
              <p className="about-lead">
                I turn ideas into{" "}
                <span className="section-gradient">
                  functional digital products
                </span>{" "}
                through thoughtful engineering and modern technology.
              </p>
              <p>
                I&apos;m a Software Engineering student at Haramaya University,
                passionate about developing scalable, user-friendly
                applications.
              </p>
              <p>
                My project work includes an e-commerce platform and management
                systems. I enjoy solving real-world problems, exploring
                technologies, and strengthening my software development skills.
              </p>

              <div className="about-highlights">
                {highlights.map(({ icon: Icon, title, description }) => (
                  <article className="about-highlight-card" key={title}>
                    <Icon aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
                ))}
              </div>

              <Link className="home-text-link" to="/about">
                Read more about me <FiArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

export default About;
