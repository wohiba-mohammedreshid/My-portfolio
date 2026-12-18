import { Link } from "react-router-dom";
import { FiArrowUp, FiArrowUpRight, FiGithub } from "react-icons/fi";

const navigation = [
  { label: "Home", to: "/#home" },
  { label: "About", to: "/#about" },
  { label: "Skills", to: "/#skills" },
  { label: "Projects", to: "/#projects" },
  { label: "Journey", to: "/#journey" },
  { label: "Playground", to: "/#playground" },
  { label: "Contact", to: "/#contact" },
];

function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-footer-inner">
        <div className="portfolio-footer-main">
          <div className="portfolio-footer-brand">
            <Link to="/#home" className="footer-brand">
              WOHIBA<span>.DEV</span>
            </Link>
            <p>
              Building meaningful digital experiences with thoughtful
              engineering and creative design.
            </p>
          </div>

          <nav className="footer-navigation" aria-label="Footer navigation">
            <h2>Explore</h2>
            {navigation.map(({ label, to }) => (
              <Link to={to} key={label}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="footer-connect">
            <h2>Connect</h2>
            <a
              href="https://github.com/wohiba-mohammedreshid"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FiGithub aria-hidden="true" />
              GitHub
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <a href="mailto:abihowhadri@gmail.com">
              Email me
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="portfolio-footer-bottom">
          <p>
            © {new Date().getFullYear()} Wohiba Mohammedreshid. All rights
            reserved.
          </p>
          <Link to="/#home">
            Back to top <FiArrowUp aria-hidden="true" />
          </Link>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
