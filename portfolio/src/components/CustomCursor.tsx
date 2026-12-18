import { useEffect, useRef } from "react";

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    const updateVisibility = () => {
      const enabled = finePointer.matches && !reducedMotion.matches;
      cursor.style.display = enabled ? "block" : "none";
      cursor.style.opacity = "0";
    };

    const handleMove = (event: PointerEvent) => {
      if (!finePointer.matches || reducedMotion.matches) return;
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      cursor.style.opacity = "1";
    };

    const hideCursor = () => {
      cursor.style.opacity = "0";
    };

    updateVisibility();
    window.addEventListener("pointermove", handleMove);
    window.addEventListener("pointerleave", hideCursor);
    finePointer.addEventListener("change", updateVisibility);
    reducedMotion.addEventListener("change", updateVisibility);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", hideCursor);
      finePointer.removeEventListener("change", updateVisibility);
      reducedMotion.removeEventListener("change", updateVisibility);
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />;
}

export default CustomCursor;
