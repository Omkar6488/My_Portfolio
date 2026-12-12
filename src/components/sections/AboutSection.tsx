"use client";

import { GraduationCap, Users } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function AboutSection() {
  const { education, leadership } = portfolioData;

  return (
    <section
      id="about"
      aria-label="About & Education"
      className="relative w-full max-w-[1862px] mx-auto px-[clamp(1rem,3vw,3.5rem)] py-[clamp(3.5rem,8vh,7rem)] border-t border-white/[0.06]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-[clamp(2.5rem,5vh,4rem)] pb-6 border-b border-white/[0.05] gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF510B]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF510B]">
              03 / PHILOSOPHY & BACKGROUND
            </span>
          </div>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3.25rem)] uppercase tracking-tight text-[#F4F0E9] leading-tight">
            ENGINEERING WITH CLARITY & PURPOSE
          </h2>
        </div>
        <p className="font-mono text-[clamp(11px,0.8vw,13px)] text-[#A7A7A7] uppercase tracking-[0.18em] max-w-sm">
          Bridging knowledge graphs, intelligent web architectures, and human-centric software design.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(2rem,4vw,3.5rem)] items-stretch">
        {/* Left Column: Personal Narrative & Engineering Principles */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-8 min-w-0">
          <div className="space-y-5 font-sans text-sm sm:text-base md:text-lg text-[#C4C0B8] leading-relaxed text-pretty">
            <blockquote className="border-l-2 border-[#FF510B] pl-4 sm:pl-5 py-1 space-y-2">
              <span className="block font-mono text-xs sm:text-sm tracking-[0.18em] text-[#FF510B] uppercase">
                योगः कर्मसु कौशलम् · YOGAḤ KARMASU KAUŚALAM
              </span>
              <p className="font-serif text-[clamp(1.25rem,2vw,1.6rem)] text-[#F4F0E9] italic font-normal leading-snug">
                &ldquo;Excellence in action is true mastery — crafting software where the precision of a Sūtra meets the soul of human design.&rdquo;
              </p>
            </blockquote>
            <p className="text-justify">
              Growing up in Nashik—a city where centuries-old heritage meets modern engineering—shaped how I think about building. I am a Computer Science &amp; Design undergraduate at K.K. Wagh Institute of Engineering Education and Research, maintaining an <span className="text-[#FF510B] font-mono font-medium whitespace-nowrap">8.70 CGPA</span>, with a focus on graph-based retrieval systems (GraphRAG), distributed web architectures, and interactive digital products.
            </p>
            <p className="text-justify">
              Inspired by the Indian ethos of <span className="text-[#F4F0E9] font-medium">Shilpa</span> (craft) and <span className="text-[#F4F0E9] font-medium">Sūtra</span> (connected knowledge), I treat engineering as both an analytical discipline and a creative art—from building core gameplay systems in C# (Unity) at Anstric Games to modeling legal graphs in Neo4j and shipping full-stack renewable energy platforms.
            </p>
          </div>

          {/* Core Values / Triplets (Fluid 1 column on mobile, 3 columns on tablet/desktop) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-[clamp(0.75rem,1.5vw,1rem)] pt-4 border-t border-white/[0.06]">
            <div className="p-4 rounded-xl bg-[#0e0e0e] border border-white/[0.06] min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF510B]">
                PILLAR 01
              </span>
              <p className="font-serif text-base sm:text-lg text-[#F4F0E9] mt-1">Technology</p>
              <p className="text-xs text-[#888] mt-1 leading-normal">Deep system fundamentals and robust graph structures.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#0e0e0e] border border-white/[0.06] min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF510B]">
                PILLAR 02
              </span>
              <p className="font-serif text-base sm:text-lg text-[#F4F0E9] mt-1">Creativity</p>
              <p className="text-xs text-[#888] mt-1 leading-normal">Refined visual aesthetics and thoughtful user experiences.</p>
            </div>
            <div className="p-4 rounded-xl bg-[#0e0e0e] border border-white/[0.06] min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF510B]">
                PILLAR 03
              </span>
              <p className="font-serif text-base sm:text-lg text-[#F4F0E9] mt-1">Real Impact</p>
              <p className="text-xs text-[#888] mt-1 leading-normal">Production solutions that solve actual human and industrial needs.</p>
            </div>
          </div>
        </div>

        {/* Right Column: Education & Co-Curricular Track */}
        <div className="lg:col-span-6 flex flex-col gap-8 min-w-0">
          {/* Education Block */}
          <div>
            <div className="flex items-center gap-2 mb-5">
              <GraduationCap className="w-5 h-5 text-[#FF510B] shrink-0" />
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F4F0E9]">
                ACADEMIC FOUNDATION
              </h3>
            </div>

            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-[clamp(1rem,2vw,1.25rem)] rounded-xl bg-[#0e0e0e] border border-white/[0.06] hover:border-white/[0.15] transition-colors min-w-0"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
                    <span className="font-serif font-bold text-base sm:text-lg text-[#F4F0E9]">
                      {edu.degree}
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-[#FF510B] font-semibold shrink-0">
                      {edu.score}
                    </span>
                  </div>
                  <p className="text-xs text-[#D4D0C8] leading-snug">{edu.institution}</p>
                  <p className="font-mono text-xs sm:text-sm text-[#B5B0A6] mt-2">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership & Activities */}
          <div className="flex-1 flex flex-col">
            <div className="flex items-center gap-2 mb-5">
              <Users className="w-5 h-5 text-[#FF510B] shrink-0" />
              <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#F4F0E9]">
                LEADERSHIP & ENGAGEMENT
              </h3>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {leadership.map((item, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#0e0e0e] border border-white/[0.06] flex flex-col justify-center min-w-0 h-full"
                >
                  <span className="font-mono text-xs font-medium uppercase text-[#FF510B] tracking-wider block">
                    {item.period}
                  </span>
                  <p className="font-serif font-bold text-base text-[#F4F0E9] mt-1">
                    {item.role}
                  </p>
                  <p className="text-xs sm:text-sm text-[#C4C0B8] mt-1">{item.organization}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
