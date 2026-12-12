"use client";

import { Trophy, Award, Sparkles, Compass, Gamepad2 } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function AchievementsSection() {
  const { achievements } = portfolioData;

  const getAchievementMeta = (index: number) => {
    switch (index) {
      case 0:
        return {
          badge: "HACKATHON FINALIST",
          metric: "TOP 10 / 180+ TEAMS",
          icon: <Trophy className="w-5 h-5 text-[#FF510B]" />,
        };
      case 1:
        return {
          badge: "HACKATHON FINALIST",
          metric: "TOP 30 / 200+ TEAMS",
          icon: <Award className="w-5 h-5 text-[#FF510B]" />,
        };
      case 2:
        return {
          badge: "NATIONAL HACKATHON",
          metric: "2× INSTITUTE LEVEL",
          icon: <Sparkles className="w-5 h-5 text-[#FF510B]" />,
        };
      case 3:
        return {
          badge: "COMPETITIVE SELECTION",
          metric: "ECLIPSE COMPETITION",
          icon: <Compass className="w-5 h-5 text-[#FF510B]" />,
        };
      default:
        return {
          badge: "TECHNICAL LEADERSHIP",
          metric: "3 GAMES SHIPPED",
          icon: <Gamepad2 className="w-5 h-5 text-[#FF510B]" />,
        };
    }
  };

  const featuredAchievements = achievements.slice(0, 2);
  const additionalAchievements = achievements.slice(2);

  return (
    <section
      id="achievements"
      aria-label="Competitive Achievements"
      className="relative w-full max-w-[1862px] mx-auto px-[clamp(1rem,3vw,3.5rem)] py-[clamp(3.5rem,8vh,7rem)] border-t border-white/[0.06]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-[clamp(2.5rem,5vh,4rem)] pb-6 border-b border-white/[0.05] gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF510B]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF510B]">
              05 / COMPETITIVE ACHIEVEMENTS
            </span>
          </div>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3.25rem)] uppercase tracking-tight text-[#F4F0E9] leading-tight">
            HACKATHONS, HONORS &amp; LEADERSHIP
          </h2>
        </div>
        <p className="font-mono text-[clamp(11px,0.8vw,13px)] text-[#A7A7A7] uppercase tracking-[0.18em] max-w-sm">
          Finalist placements across 380+ competing teams, institute-level selections, and game production leadership.
        </p>
      </div>

      {/* Editorial Highlight Metrics Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-[clamp(1.5rem,3vw,2.5rem)]">
        {[
          { value: "TOP 10", label: "IDS Hackathon (180+ Teams)" },
          { value: "TOP 30", label: "Blockverse (200+ Teams)" },
          { value: "2× SIH", label: "Institute Level Selections" },
          { value: "3 GAMES", label: "Delivered as Team Leader" },
        ].map((stat) => (
          <div
            key={stat.value}
            className="p-4 sm:p-5 rounded-xl bg-[#0e0e0e]/60 border border-white/[0.06] flex flex-col justify-between min-w-0"
          >
            <span className="font-serif font-bold text-[clamp(1.4rem,2.2vw,2rem)] text-[#FF510B] leading-none">
              {stat.value}
            </span>
            <span className="font-mono text-[11px] text-[#A7A7A7] uppercase tracking-wider mt-2 truncate">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Row 1: Featured Hackathon Finalist Cards (2-column symmetrical split) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(1.25rem,2.5vw,2rem)] mb-[clamp(1.25rem,2.5vw,2rem)]">
        {featuredAchievements.map((item, idx) => {
          const meta = getAchievementMeta(idx);
          return (
            <article
              key={item.title}
              className="group relative bg-[#0e0e0e]/80 border border-white/[0.08] hover:border-[#FF510B]/50 rounded-2xl p-[clamp(1.5rem,2.5vw,2.25rem)] transition-all duration-300 backdrop-blur-sm hover:shadow-[0_12px_40px_rgba(0,0,0,0.7)] flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-[#141414] border border-white/[0.08] shrink-0">
                      {meta.icon}
                    </div>
                    <span className="font-mono text-[11px] text-[#A7A7A7] tracking-[0.2em] uppercase truncate">
                      HONOR 0{idx + 1} · {meta.badge}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] px-3 py-1 rounded-full bg-[#161616] border border-[#FF510B]/30 text-[#FF510B] shrink-0">
                    {meta.metric}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-[clamp(1.35rem,2vw,1.85rem)] tracking-tight leading-[1.15] text-[#F4F0E9] group-hover:text-[#FF510B] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="font-sans text-sm sm:text-base text-[#C4C0B8] mt-3 leading-relaxed">
                  {item.organizer}
                </p>
              </div>

              <div className="pt-5 mt-6 border-t border-white/[0.06] flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-[#777]">
                <span>VERIFIED PLACEMENT</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF510B]/80" />
              </div>
            </article>
          );
        })}
      </div>

      {/* Row 2: Competitive Selections & Leadership (3-column symmetrical split) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-[clamp(1.25rem,2.5vw,2rem)]">
        {additionalAchievements.map((item, idx) => {
          const actualIdx = idx + 2;
          const meta = getAchievementMeta(actualIdx);
          return (
            <article
              key={item.title}
              className="group relative bg-[#0e0e0e]/70 border border-white/[0.08] hover:border-[#FF510B]/50 rounded-2xl p-[clamp(1.25rem,2vw,1.75rem)] transition-all duration-300 backdrop-blur-sm hover:shadow-[0_12px_40px_rgba(0,0,0,0.7)] flex flex-col justify-between min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="p-2 rounded-lg bg-[#141414] border border-white/[0.08] shrink-0">
                    {meta.icon}
                  </div>
                  <span className="font-mono text-[10px] text-[#FF510B] tracking-[0.18em] uppercase truncate">
                    HONOR 0{actualIdx + 1} · {meta.metric}
                  </span>
                </div>

                <h3 className="font-serif font-bold text-[clamp(1.2rem,1.6vw,1.5rem)] tracking-tight leading-[1.2] text-[#F4F0E9] group-hover:text-[#FF510B] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-[#C4C0B8] mt-2.5 leading-relaxed">
                  {item.organizer}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-white/[0.06] flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[#777]">
                <span>{meta.badge}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#FF510B]/70" />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
