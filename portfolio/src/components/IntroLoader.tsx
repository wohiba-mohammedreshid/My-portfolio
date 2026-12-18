import { useEffect, useState } from "react";

const sessionKey = "wohiba-portfolio-intro-seen";

function IntroLoader() {
  const [isVisible, setIsVisible] = useState(
    () =>
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !window.sessionStorage.getItem(sessionKey),
  );

  useEffect(() => {
    if (!isVisible) return;

    window.sessionStorage.setItem(sessionKey, "true");
    const timeoutId = window.setTimeout(() => setIsVisible(false), 1450);

    return () => window.clearTimeout(timeoutId);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="intro-loader" role="status" aria-label="Loading portfolio">
      <div className="intro-loader-content">
        <p className="intro-loader-mark">
          WOHIBA<span>.DEV</span>
        </p>
        <p className="intro-loader-caption">Thoughtful design. Solid engineering.</p>
        <div className="intro-loader-progress" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}

export default IntroLoader;
