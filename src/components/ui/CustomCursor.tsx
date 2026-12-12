"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const arrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || prefersReducedMotion) return;

    const arrow = arrowRef.current;
    if (!arrow) return;

    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = -100;
    let mouseY = -100;
    let isVisible = false;
    let isHoveringInteractive = false;
    let isHoveringText = false;
    let isPressed = false;
    let rafId = 0;

    const updateState = () => {
      arrow.style.opacity = !isVisible || isHoveringText ? "0" : "1";
      arrow.dataset.interactive = isHoveringInteractive ? "true" : "false";
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) isVisible = true;

      const target = e.target as HTMLElement | null;
      if (target) {
        isHoveringText = Boolean(target.closest("input, textarea, select"));
        isHoveringInteractive = Boolean(
          target.closest("a, button, [role='button'], summary")
        );
      }
      updateState();
    };

    const onMouseDown = () => {
      isPressed = true;
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
      updateState();
    };

    const render = () => {
      const scale = isPressed ? 0.9 : isHoveringInteractive ? 1.12 : 1;
      arrow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${scale})`;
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
    <div
      ref={arrowRef}
      aria-hidden="true"
      data-interactive="false"
      className="group pointer-events-none fixed top-0 left-0 z-[9999] opacity-0 transition-opacity duration-150 will-change-transform hidden md:block"
      style={{ transformOrigin: "2px 2px" }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] group-data-[interactive=true]:drop-shadow-[0_0_10px_rgba(255,81,11,0.75)] transition-all duration-150"
      >
        <path
          d="M3 2.5L19.5 11.2L11.8 13.4L8.6 20.5L3 2.5Z"
          className="fill-[#0B0B0B] stroke-[#FF510B] group-data-[interactive=true]:fill-[#FF510B] group-data-[interactive=true]:stroke-[#F4F0E9] transition-colors duration-150"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
