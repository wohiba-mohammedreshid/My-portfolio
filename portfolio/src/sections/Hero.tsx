import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { FiArrowDown, FiArrowUpRight } from "react-icons/fi";
import MagneticButton from "../components/MagneticButton";

gsap.registerPlugin(useGSAP);

const Scene3D = lazy(() => import("../components/Scene3D"));

function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneEnabled, setSceneEnabled] = useState(
    () =>
      window.matchMedia("(min-width: 768px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateScenePreference = () => {
      setSceneEnabled(desktopQuery.matches && !motionQuery.matches);
    };

    desktopQuery.addEventListener("change", updateScenePreference);
    motionQuery.addEventListener("change", updateScenePreference);

    return () => {
      desktopQuery.removeEventListener("change", updateScenePreference);
      motionQuery.removeEventListener("change", updateScenePreference);
    };
  }, []);

  useEffect(() => {
    if (!sceneEnabled) {
      setSceneReady(false);
      return;
    }

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const loadScene = () => setSceneReady(true);
    const requestIdle = window.requestIdleCallback;

    if (typeof requestIdle === "function") {
      idleId = requestIdle(loadScene, { timeout: 1200 });
    } else {
      timeoutId = window.setTimeout(loadScene, 500);
    }

    return () => {
      if (idleId !== undefined) {
        window.cancelIdleCallback?.(idleId);
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId);
      }
    };
  }, [sceneEnabled]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      gsap.from(".hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.from(".hero-scene", {
        opacity: 0,
        scale: 0.92,
        duration: 1.1,
        delay: 0.2,
        ease: "power3.out",
      });
    },
    { scope: heroRef },
  );

  return (
    <section
      id="home"
      ref={heroRef}
      className="cinematic-hero"
      aria-labelledby="hero-heading"
    >
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow--purple" aria-hidden="true" />
      <div className="hero-glow hero-glow--cyan" aria-hidden="true" />

      <div className="hero-layout">
        <div className="hero-copy">
          <p className="hero-intro hero-reveal">
            <span className="availability-dot" aria-hidden="true" />
            Hello, world! I&apos;m Wohiba <span aria-hidden="true">👋</span>
          </p>

          <h1 id="hero-heading" className="hero-title">
            <span className="hero-title-line hero-reveal">I BUILD</span>
            <span className="hero-title-line hero-title-gradient hero-reveal">
              DIGITAL
            </span>
            <span className="hero-title-line hero-reveal">
              EXPERIENCES<span className="hero-period">.</span>
            </span>
          </h1>

          <p className="hero-description hero-reveal">
            Full-Stack Developer &amp; Software Engineering Student crafting
            powerful, scalable, and visually stunning digital products.
          </p>

          <div className="hero-actions hero-reveal">
            <MagneticButton href="#projects" className="hero-button hero-button--primary">
              Explore Projects
              <FiArrowUpRight aria-hidden="true" />
            </MagneticButton>
            <MagneticButton href="#contact" className="hero-button hero-button--secondary">
              Let&apos;s Connect
              <FiArrowUpRight aria-hidden="true" />
            </MagneticButton>
            <a
              href="/Wohiba_Mohammedreshid_Mohammed_CV.pdf"
              target="_blank"
              rel="noreferrer"
              className="hero-button hero-button--secondary"
            >
              View my CV
            </a>
            <a
              href="/Wohiba_Mohammedreshid_Mohammed_CV.pdf"
              download
              className="hero-button hero-button--secondary"
            >
              <FiArrowDown aria-hidden="true" />
              Download CV
            </a>
          </div>

          <a className="hero-scroll hero-reveal" href="#about">
            <FiArrowDown aria-hidden="true" />
            Scroll to explore
          </a>

          <div className="hero-footnote hero-reveal">
            <span className="hero-footnote-line" aria-hidden="true" />
            <span>Thoughtful design. Solid engineering.</span>
          </div>
        </div>

        <div className="hero-visual hero-scene">
          <div className="scene-frame">
            {sceneReady && sceneEnabled ? (
              <Suspense
                fallback={
                  <div className="scene-static-fallback" aria-hidden="true" />
                }
              >
                <Scene3D />
              </Suspense>
            ) : (
              <div className="scene-static-fallback" aria-hidden="true" />
            )}
            <div className="scene-orbit scene-orbit--one" aria-hidden="true" />
            <div className="scene-orbit scene-orbit--two" aria-hidden="true" />
            <div className="scene-index" aria-hidden="true">
              <span>01</span>
              <span className="scene-index-divider" />
              <span>BUILD / CREATE / REPEAT</span>
            </div>
            <div className="scene-label" aria-hidden="true">
              <span className="scene-label-dot" />
              <span>Interactive by nature</span>
            </div>
          </div>
          <p className="scene-caption">
            <span>CREATIVE ENGINEERING</span>
            <span>BUILT TO MOVE.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
