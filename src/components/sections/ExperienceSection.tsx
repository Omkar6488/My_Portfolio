"use client";

import { Briefcase, ShieldCheck } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import SpotlightCard from "@/components/ui/SpotlightCard";

export default function ExperienceSection() {
  const { experience, certifications } = portfolioData;

  return (
    <section
      id="experience"
      aria-label="Professional Experience"
      className="relative w-full max-w-[1862px] mx-auto px-[clamp(1rem,3vw,3.5rem)] py-[clamp(3.5rem,8vh,7rem)] border-t border-white/[0.06]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-[clamp(2.5rem,5vh,4rem)] pb-6 border-b border-white/[0.05] gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF510B]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF510B]">
              04 / PROFESSIONAL EXPERIENCE
            </span>
          </div>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3.25rem)] uppercase tracking-tight text-[#F4F0E9] leading-tight">
            INDUSTRY EXPERIENCE &amp; CREDENTIALS
          </h2>
        </div>
        <p className="font-mono text-[clamp(11px,0.8vw,13px)] text-[#A7A7A7] uppercase tracking-[0.18em] max-w-sm">
          Verified studio engineering internship and industry-recognized technical certifications.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(2rem,4vw,3.5rem)] items-stretch">
        {/* Left Column: Studio Internship */}
        <div className="lg:col-span-7 flex flex-col gap-6 min-w-0">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-[#FF510B] shrink-0" />
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F4F0E9]">
              PROFESSIONAL WORK HISTORY
            </h3>
          </div>

          {experience.map((exp, idx) => (
            <SpotlightCard
              key={idx}
              className="flex-1 p-[clamp(1.25rem,2.5vw,2rem)] rounded-2xl bg-[#0e0e0e]/80 border border-white/[0.08] hover:border-[#FF510B]/50 transition-all duration-300 min-w-0"
            >
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-5 border-b border-white/[0.06] gap-2">
                  <div className="min-w-0">
                    <h4 className="font-serif font-bold text-[clamp(1.35rem,2vw,1.75rem)] text-[#F4F0E9] truncate">
                      {exp.role}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#FF510B] font-mono mt-0.5">
                      {exp.company} · {exp.location}
                    </p>
                  </div>
                  <div className="text-left sm:text-right shrink-0">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#161616] border border-white/[0.08] font-mono text-[11px] sm:text-xs text-[#A7A7A7]">
                      {exp.period}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3.5 font-sans text-sm sm:text-base text-[#C4C0B8] leading-relaxed">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5">
                      <span className="text-[#FF510B] mt-1.5 text-xs shrink-0">◆</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Tags: Production Focus & Stack */}
              <div className="pt-5 mt-6 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {["Unity Engine", "C#", "Gameplay Systems", "Team Production", "Git"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-md bg-[#161616] text-[#A7A7A7] border border-white/[0.06]"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#FF510B]">
                  {exp.type}
                </span>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Right Column: Verified Certifications */}
        <div className="lg:col-span-5 flex flex-col gap-6 min-w-0">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#FF510B] shrink-0" />
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F4F0E9]">
              VERIFIED CERTIFICATIONS
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {certifications.map((cert, cIdx) => (
              <SpotlightCard
                key={cIdx}
                className="p-4 sm:p-5 rounded-xl bg-[#0e0e0e] border border-white/[0.06] hover:border-[#FF510B]/40 transition-colors min-w-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <span className="font-mono text-xs font-medium uppercase text-[#FF510B] tracking-widest block">
                      {cert.date}
                    </span>
                    <h5 className="font-serif font-bold text-base sm:text-lg text-[#F4F0E9] mt-1.5 leading-snug">
                      {cert.title}
                    </h5>
                  </div>
                </div>
                <p className="font-mono text-xs sm:text-sm text-[#C4C0B8] mt-2.5">
                  {cert.issuer}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
