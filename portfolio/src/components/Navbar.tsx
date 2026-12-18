import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import { HiMenu, HiX } from "react-icons/hi";
import ThemeToggle from "./ThemeToggle";

const navigation: { label: string; to: string }[] = [
  { label: "Home", to: "/" },
  { label: "About", to: "/#about" },
  { label: "Skills", to: "/#skills" },
  { label: "Projects", to: "/#projects" },
  { label: "Journey", to: "/#journey" },
  { label: "Resume", to: "/resume" },
  { label: "Playground", to: "/#playground" },
  { label: "Contact", to: "/#contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      firstLinkRef.current?.focus();
    }
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
    menuToggleRef.current?.focus();
  };

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label="Main navigation">
        <Link className="nav-brand" to="/" onClick={() => setIsOpen(false)}>
          WOHIBA<span>.DEV</span>
        </Link>

        <div
          id="primary-navigation"
          className={`nav-links${isOpen ? " is-open" : ""}`}
          onKeyDown={(event) => {
            if (event.key === "Escape" && isOpen) {
              closeMenu();
            }
          }}
        >
          {navigation.map(({ label, to }, index) => (
            <Link
              key={to}
              to={to}
              className="nav-link"
              ref={index === 0 ? firstLinkRef : undefined}
              onClick={() => {
                if (isOpen) closeMenu();
              }}
            >
              {label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <div className="availability-indicator">
            <span className="availability-dot" aria-hidden="true" />
            <span>Available for opportunities</span>
          </div>
          <ThemeToggle />
          <Link className="nav-cta" to="/contact" onClick={() => setIsOpen(false)}>
            Let&apos;s talk
            <FiArrowUpRight aria-hidden="true" />
          </Link>
          <button
            type="button"
            ref={menuToggleRef}
            className="nav-menu-toggle"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <HiX aria-hidden="true" /> : <HiMenu aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
