"use client";

import { useState } from "react";
import { Code2, Globe, Database, Brain, Cpu, BookOpen, Terminal, LayoutGrid, Network } from "lucide-react";
import SkillsKnowledgeGraph from "./SkillsKnowledgeGraph";

type DomainKey = "all" | "ai" | "web" | "systems" | "data" | "core";

interface SkillNode {
  symbol: string;
  name: string;
  category: string;
  domain: Exclude<DomainKey, "all">;
  appliedIn: string;
}

const SKILL_NODES: SkillNode[] = [
  { symbol: "Gr", name: "GraphRAG", category: "AI & Knowledge Graphs", domain: "ai", appliedIn: "LexisGraph — Legal compliance retrieval pipeline" },
  { symbol: "Nj", name: "Neo4j", category: "Graph Database", domain: "data", appliedIn: "LexisGraph — Entity & obligation knowledge graph" },
  { symbol: "Lm", name: "LLMs", category: "AI & Reasoning", domain: "ai", appliedIn: "LexisGraph — Contextual legal synthesis & extraction" },
  { symbol: "Rg", name: "RAG Pipelines", category: "AI & Retrieval", domain: "ai", appliedIn: "LexisGraph — NLP NER & relation extraction workflow" },
  { symbol: "Py", name: "Python", category: "Languages", domain: "ai", appliedIn: "LexisGraph — FastAPI & NLP graph pipelines" },
  { symbol: "Fa", name: "FastAPI", category: "Backend & APIs", domain: "systems", appliedIn: "LexisGraph — High-throughput inference & graph API" },

  { symbol: "Nx", name: "Next.js", category: "Web & Frontend", domain: "web", appliedIn: "Portfolio & production full-stack web apps" },
  { symbol: "Re", name: "React.js", category: "Web & Frontend", domain: "web", appliedIn: "Urja Sync & NGO–Student Collaboration Platform" },
  { symbol: "Rn", name: "React Native", category: "Mobile & Expo", domain: "web", appliedIn: "OrbitIQ — Space news & rocket launch telemetry app" },
  { symbol: "Tw", name: "Tailwind CSS", category: "UI Systems", domain: "web", appliedIn: "Design-engineered interfaces & responsive layouts" },
  { symbol: "Js", name: "JavaScript", category: "Languages", domain: "web", appliedIn: "Full-stack MERN applications & interactive UIs" },
  { symbol: "Nd", name: "Node.js", category: "Backend & Systems", domain: "systems", appliedIn: "Urja Sync & NGO Platform REST architectures" },

  { symbol: "Ex", name: "Express.js", category: "Backend & Systems", domain: "systems", appliedIn: "JWT auth, RBAC & CRUD APIs across MERN apps" },
  { symbol: "Mg", name: "MongoDB", category: "Databases", domain: "data", appliedIn: "Urja Sync & NGO Platform document schemas" },
  { symbol: "Pg", name: "PostgreSQL", category: "Databases", domain: "data", appliedIn: "Relational data modeling & structured queries" },
  { symbol: "My", name: "MySQL", category: "Databases", domain: "data", appliedIn: "Transactional database design & SQL optimization" },
  { symbol: "C#", name: "C#", category: "Languages & Game Dev", domain: "systems", appliedIn: "Anstric Games — Flagship title gameplay & state systems" },
  { symbol: "Un", name: "Unity Engine", category: "Game Systems", domain: "systems", appliedIn: "Anstric Games — Physics, collision & reusable UI" },

  { symbol: "C+", name: "C++", category: "Languages", domain: "core", appliedIn: "Algorithmic problem solving & systems fundamentals" },
  { symbol: "Ds", name: "DSA", category: "CS Fundamentals", domain: "core", appliedIn: "Competitive coding on LeetCode & graph algorithms" },
  { symbol: "Oo", name: "OOP", category: "CS Fundamentals", domain: "core", appliedIn: "Modular C# game architecture & backend design" },
  { symbol: "Db", name: "DBMS", category: "CS Fundamentals", domain: "core", appliedIn: "Query planning across Neo4j, MongoDB & SQL" },
  { symbol: "Os", name: "Operating Systems", category: "CS Fundamentals", domain: "core", appliedIn: "Concurrency, memory & performance profiling" },
  { symbol: "Gt", name: "Git / GitHub", category: "Workflow & Tooling", domain: "systems", appliedIn: "Team production workflows & version control" },
];

const DOMAINS: { key: DomainKey; label: string; icon: React.ReactNode }[] = [
  { key: "all", label: "All Nodes", icon: <Terminal className="w-3.5 h-3.5" /> },
  { key: "ai", label: "AI & GraphRAG", icon: <Brain className="w-3.5 h-3.5" /> },
  { key: "web", label: "Web & Mobile", icon: <Globe className="w-3.5 h-3.5" /> },
  { key: "systems", label: "Backend & Unity", icon: <Cpu className="w-3.5 h-3.5" /> },
  { key: "data", label: "Databases", icon: <Database className="w-3.5 h-3.5" /> },
  { key: "core", label: "Core CS", icon: <BookOpen className="w-3.5 h-3.5" /> },
];

export default function SkillsSection() {
  const [viewMode, setViewMode] = useState<"matrix" | "graph">("matrix");
  const [activeDomain, setActiveDomain] = useState<DomainKey>("all");
  const [selectedNode, setSelectedNode] = useState<SkillNode>(SKILL_NODES[0]);

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="relative w-full max-w-[1862px] mx-auto px-[clamp(1rem,3vw,3.5rem)] py-[clamp(3rem,6vh,6rem)] border-t border-white/[0.06]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-[clamp(2rem,4vh,3rem)] pb-6 border-b border-white/[0.05] gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF510B]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF510B]">
              TECHNICAL PROFICIENCIES
            </span>
          </div>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3.25rem)] uppercase tracking-tight text-[#F4F0E9] leading-tight">
            SKILLS &amp; ARCHITECTURAL MATRIX
          </h2>
        </div>

        {/* View Mode Switcher: Matrix View vs Knowledge Graph */}
        <div className="flex flex-col sm:items-end gap-3">
          <div className="inline-flex items-center p-1 rounded-full bg-[#0e0e0e] border border-white/[0.08] w-fit">
            <button
              type="button"
              onClick={() => setViewMode("matrix")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-all ${
                viewMode === "matrix"
                  ? "bg-[#FF510B] text-white shadow-[0_0_14px_rgba(255,81,11,0.3)]"
                  : "text-[#A7A7A7] hover:text-[#F4F0E9]"
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Matrix</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("graph")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-all ${
                viewMode === "graph"
                  ? "bg-[#FF510B] text-white shadow-[0_0_14px_rgba(255,81,11,0.3)]"
                  : "text-[#A7A7A7] hover:text-[#F4F0E9]"
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>Knowledge Graph</span>
            </button>
          </div>
          <p className="font-mono text-[clamp(11px,0.8vw,13px)] text-[#A7A7A7] uppercase tracking-[0.18em] max-w-sm md:text-right">
            {viewMode === "graph"
              ? "Interactive Neo4j-style map linking shipped systems and core technologies."
              : "Filter by domain or select any technology node to inspect where it ships."}
          </p>
        </div>
      </div>

      {viewMode === "graph" ? (
        <SkillsKnowledgeGraph />
      ) : (
        <>

      {/* Domain Filter Bar + Live Node Inspector */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6">
        {/* Domain Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {DOMAINS.map((domain) => {
            const isActive = activeDomain === domain.key;
            return (
              <button
                key={domain.key}
                type="button"
                onClick={() => setActiveDomain(domain.key)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider transition-all duration-200 border ${
                  isActive
                    ? "bg-[#FF510B] text-white border-[#FF510B] shadow-[0_0_16px_rgba(255,81,11,0.3)]"
                    : "bg-[#0e0e0e] text-[#A7A7A7] border-white/[0.08] hover:border-white/[0.2] hover:text-[#F4F0E9]"
                }`}
              >
                {domain.icon}
                <span>{domain.label}</span>
              </button>
            );
          })}
        </div>

        {/* Live Selected Node Inspector */}
        <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#0e0e0e] border border-[#FF510B]/30 min-w-0 max-w-full overflow-hidden">
          <Code2 className="w-4 h-4 text-[#FF510B] shrink-0" />
          <div className="min-w-0 flex-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 font-mono text-xs leading-snug">
            <span className="text-[#FF510B] font-semibold uppercase whitespace-nowrap shrink-0">
              [{selectedNode.symbol}] {selectedNode.name}
            </span>
            <span className="text-[#666] hidden sm:inline shrink-0">→</span>
            <span className="text-[#C4C0B8] min-w-0 break-words">
              {selectedNode.appliedIn}
            </span>
          </div>
        </div>
      </div>

      {/* Periodic / Node Matrix Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {SKILL_NODES.map((node, idx) => {
          const isMatch = activeDomain === "all" || node.domain === activeDomain;
          const isSelected = selectedNode.name === node.name;

          return (
            <button
              key={node.name}
              type="button"
              onClick={() => setSelectedNode(node)}
              onMouseEnter={() => setSelectedNode(node)}
              className={`group relative text-left p-3.5 sm:p-4 rounded-xl border transition-all duration-250 min-w-0 focus:outline-none ${
                isSelected
                  ? "bg-[#141414] border-[#FF510B] shadow-[0_0_20px_rgba(255,81,11,0.18)]"
                  : isMatch
                  ? "bg-[#0e0e0e]/80 border-white/[0.08] hover:border-[#FF510B]/50 hover:bg-[#121212]"
                  : "bg-[#0a0a0a]/40 border-white/[0.03] opacity-30 hover:opacity-75"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="font-mono text-[10px] text-[#666] tracking-wider">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-serif font-bold text-lg sm:text-xl leading-none transition-colors ${
                    isSelected
                      ? "text-[#FF510B]"
                      : "text-[#A7A7A7] group-hover:text-[#FF510B]"
                  }`}
                >
                  {node.symbol}
                </span>
              </div>

              <p className="font-sans font-semibold text-xs sm:text-sm text-[#F4F0E9] truncate">
                {node.name}
              </p>
              <p className="font-mono text-[10px] text-[#777] uppercase tracking-wider mt-0.5 truncate">
                {node.category}
              </p>
            </button>
          );
        })}
      </div>
        </>
      )}
    </section>
  );
}
