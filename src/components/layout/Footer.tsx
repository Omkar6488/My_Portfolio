"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full max-w-[1862px] mx-auto px-[clamp(1rem,3vw,3.5rem)] py-[clamp(1.75rem,3.5vh,2.5rem)] border-t border-white/[0.06] text-[#A7A7A7] font-mono text-xs sm:text-sm tracking-wider select-none">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6">
        {/* Left: Copyright */}
        <div className="flex items-center text-center md:text-left">
          <span>© 2026 OMKAR MORE. ALL RIGHTS RESERVED.</span>
        </div>

        {/* Right: Back to Top */}
        <button
          type="button"
          onClick={scrollToTop}
          className="group inline-flex items-center gap-1.5 text-[#A7A7A7] hover:text-[#FF510B] transition-colors"
        >
          <span className="uppercase tracking-widest text-xs sm:text-sm">Back to top</span>
          <ArrowUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
