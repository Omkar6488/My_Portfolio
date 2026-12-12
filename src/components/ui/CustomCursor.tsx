"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReducedMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHoveringInteractive = false;
    let isHoveringText = false;
    let isPressed = false;
    let rafId = 0;

    const updateVisibility = () => {
      const opacity = !isVisible || isHoveringText ? "0" : "1";
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        ringX = mouseX;
        ringY = mouseY;
        updateVisibility();
      }

      const target = e.target as HTMLElement | null;
      if (target) {
        isHoveringText = Boolean(target.closest("input, textarea, select"));
        isHoveringInteractive = Boolean(
          target.closest("a, button, [role='button'], summary")
        );
        updateVisibility();
      }
    };

    const onMouseDown = () => {
      isPressed = true;
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
      updateVisibility();
    };

    const render = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      const dotScale = isPressed ? 0.75 : isHoveringInteractive ? 0.65 : 1;
      const ringScale = isPressed ? 0.85 : isHoveringInteractive ? 1.55 : 1;

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      if (isHoveringInteractive) {
        ring.style.borderColor = "rgba(255, 81, 11, 0.85)";
        ring.style.backgroundColor = "rgba(255, 81, 11, 0.08)";
      } else {
        ring.style.borderColor = "rgba(244, 240, 233, 0.4)";
        ring.style.backgroundColor = "transparent";
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.removeEventListener("mouseleave", onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      {/* Outer Trailing Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] w-8 h-8 rounded-full border opacity-0 transition-[opacity,border-color,background-color] duration-200 will-change-transform hidden md:block"
      />
      {/* Inner Precision Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9999] w-1.5 h-1.5 rounded-full bg-[#FF510B] shadow-[0_0_10px_rgba(255,81,11,0.8)] opacity-0 transition-opacity duration-150 will-change-transform hidden md:block"
      />
    </>
  );
}
