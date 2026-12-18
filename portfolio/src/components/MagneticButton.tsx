import {
  useRef,
  type AnchorHTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

type MagneticButtonProps = Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  | "href"
  | "children"
  | "className"
  | "onPointerMove"
  | "onPointerLeave"
  | "onBlur"
> & {
  href: string;
  children: ReactNode;
  className: string;
};

function MagneticButton({
  href,
  children,
  className,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const moveX = useRef<((value: number) => void) | null>(null);
  const moveY = useRef<((value: number) => void) | null>(null);

  useGSAP(
    () => {
      if (!buttonRef.current) {
        return;
      }

      moveX.current = gsap.quickTo(buttonRef.current, "x", {
        duration: 0.35,
        ease: "power3.out",
      });
      moveY.current = gsap.quickTo(buttonRef.current, "y", {
        duration: 0.35,
        ease: "power3.out",
      });
    },
    { scope: buttonRef },
  );

  const handlePointerMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (
      event.pointerType === "touch" ||
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const button = buttonRef.current;
    if (!button) {
      return;
    }

    const bounds = button.getBoundingClientRect();
    const offsetX = event.clientX - (bounds.left + bounds.width / 2);
    const offsetY = event.clientY - (bounds.top + bounds.height / 2);

    moveX.current?.(offsetX * 0.12);
    moveY.current?.(offsetY * 0.18);
  };

  const handlePointerLeave = () => {
    if (!buttonRef.current) {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(buttonRef.current, { x: 0, y: 0 });
      return;
    }

    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.65,
      ease: "elastic.out(1, 0.35)",
    });
  };

  return (
    <a
      ref={buttonRef}
      href={href}
      className={className}
      {...props}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onBlur={handlePointerLeave}
    >
      {children}
    </a>
  );
}

export default MagneticButton;
