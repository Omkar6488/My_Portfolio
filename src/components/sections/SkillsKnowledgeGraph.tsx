"use client";

import { useRef, useState } from "react";
import { RotateCcw, Network, ArrowDownRight } from "lucide-react";

type NodeKind = "core" | "system" | "tech";

interface GraphNode {
  id: string;
  label: string;
  kind: NodeKind;
  x: number;
  y: number;
  detail: string;
  sectionHref?: string;
}

interface GraphEdge {
  source: string;
  target: string;
}

const INITIAL_NODES: GraphNode[] = [
  // Core
  {
    id: "omkar",
    label: "OMKAR MORE",
    kind: "core",
    x: 460,
    y: 230,
    detail: "CS & Design Engineer · GraphRAG, Full-Stack & Game Systems",
    sectionHref: "#about",
  },

  // Ring 1: Shipped Systems & Experience
  {
    id: "lexis",
    label: "LexisGraph",
    kind: "system",
    x: 245,
    y: 120,
    detail: "AI Legal Compliance Platform powered by Neo4j & GraphRAG",
    sectionHref: "#work",
  },
  {
    id: "urja",
    label: "Urja Sync",
    kind: "system",
    x: 680,
    y: 120,
    detail: "MERN Renewable Energy Management Dashboard (4 energy sources)",
    sectionHref: "#work",
  },
  {
    id: "ngo",
    label: "NGO Platform",
    kind: "system",
    x: 700,
    y: 335,
    detail: "3-Role Collaboration & Volunteer Dispatch Platform",
    sectionHref: "#work",
  },
  {
    id: "orbit",
    label: "OrbitIQ",
    kind: "system",
    x: 460,
    y: 375,
    detail: "React Native Space News & Launch Telemetry App",
    sectionHref: "#work",
  },
  {
    id: "anstric",
    label: "Anstric Games",
    kind: "system",
    x: 225,
    y: 330,
    detail: "Game Developer Intern — Flagship Title C# / Unity Production",
    sectionHref: "#experience",
  },

  // Ring 2: Technologies
  { id: "graphrag", label: "GraphRAG", kind: "tech", x: 95, y: 75, detail: "Contextual graph-powered retrieval & reasoning" },
  { id: "neo4j", label: "Neo4j", kind: "tech", x: 105, y: 175, detail: "Connected entity & obligation graph database" },
  { id: "python", label: "Python", kind: "tech", x: 245, y: 40, detail: "NLP pipelines, FastAPI & AI workflows" },
  { id: "fastapi", label: "FastAPI", kind: "tech", x: 375, y: 65, detail: "High-throughput inference & graph APIs" },

  { id: "react", label: "React.js", kind: "tech", x: 810, y: 225, detail: "Interactive UI architecture across Urja Sync & NGO" },
  { id: "node", label: "Node.js", kind: "tech", x: 825, y: 115, detail: "REST APIs, JWT auth & RBAC backends" },
  { id: "mongo", label: "MongoDB", kind: "tech", x: 815, y: 345, detail: "Flexible document schemas for full-stack apps" },
  { id: "nextjs", label: "Next.js", kind: "tech", x: 580, y: 55, detail: "SSR, App Router & editorial web experiences" },

  { id: "rn", label: "React Native", kind: "tech", x: 590, y: 425, detail: "Cross-platform mobile telemetry with Expo" },
  { id: "unity", label: "Unity", kind: "tech", x: 85, y: 300, detail: "Real-time gameplay, physics & UI systems" },
  { id: "csharp", label: "C#", kind: "tech", x: 110, y: 405, detail: "Modular gameplay mechanics & state machines" },
  { id: "dsa", label: "DSA / C++", kind: "tech", x: 325, y: 420, detail: "Competitive problem solving & graph algorithms" },
];

const EDGES: GraphEdge[] = [
  // Core connections
  { source: "omkar", target: "lexis" },
  { source: "omkar", target: "urja" },
  { source: "omkar", target: "ngo" },
  { source: "omkar", target: "orbit" },
  { source: "omkar", target: "anstric" },
  { source: "omkar", target: "nextjs" },
  { source: "omkar", target: "dsa" },

  // LexisGraph
  { source: "lexis", target: "graphrag" },
  { source: "lexis", target: "neo4j" },
  { source: "lexis", target: "python" },
  { source: "lexis", target: "fastapi" },

  // Urja Sync
  { source: "urja", target: "react" },
  { source: "urja", target: "node" },
  { source: "urja", target: "mongo" },
  { source: "urja", target: "nextjs" },

  // NGO Platform
  { source: "ngo", target: "react" },
  { source: "ngo", target: "node" },
  { source: "ngo", target: "mongo" },

  // OrbitIQ
  { source: "orbit", target: "rn" },
  { source: "orbit", target: "react" },

  // Anstric Games
  { source: "anstric", target: "unity" },
  { source: "anstric", target: "csharp" },
  { source: "anstric", target: "dsa" },
];

export default function SkillsKnowledgeGraph() {
  const [nodes, setNodes] = useState<GraphNode[]>(INITIAL_NODES);
  const [activeId, setActiveId] = useState<string>("lexis");
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const activeNode = nodes.find((n) => n.id === activeId) || nodes[0];

  const connectedIds = new Set<string>([activeId]);
  EDGES.forEach((edge) => {
    if (edge.source === activeId) connectedIds.add(edge.target);
    if (edge.target === activeId) connectedIds.add(edge.source);
  });

  const getSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 920,
      y: ((clientY - rect.top) / rect.height) * 465,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!draggingId) return;
    const { x, y } = getSvgCoords(e.clientX, e.clientY);
    const clampedX = Math.max(55, Math.min(865, x));
    const clampedY = Math.max(35, Math.min(430, y));
    setNodes((prev) =>
      prev.map((n) =>
        n.id === draggingId ? { ...n, x: clampedX, y: clampedY } : n
      )
    );
  };

  const handlePointerUp = () => {
    setDraggingId(null);
  };

  const handleJump = (href?: string) => {
    if (!href) return;
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="rounded-2xl bg-[#0b0b0b]/90 border border-white/[0.08] overflow-hidden">
      {/* Top Graph Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/[0.06] bg-[#0e0e0e]">
        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-[#A7A7A7]">
          <Network className="w-4 h-4 text-[#FF510B]" />
          <span>CAREER KNOWLEDGE GRAPH · DRAG OR CLICK NODES TO EXPLORE</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-3 font-mono text-[10px] uppercase tracking-wider text-[#777]">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#FF510B]" /> Core
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#F4F0E9]" /> Systems
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#555]" /> Stack
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setNodes(INITIAL_NODES);
              setActiveId("lexis");
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider text-[#A7A7A7] hover:text-[#F4F0E9] bg-[#141414] border border-white/[0.08] hover:border-[#FF510B]/40 transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <div className="relative w-full bg-[radial-gradient(circle_at_center,rgba(255,81,11,0.05)_0%,transparent_65%)]">
        <svg
          ref={svgRef}
          viewBox="0 0 920 465"
          className="w-full h-auto min-h-[280px] max-h-[520px] select-none touch-none"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          {/* Edges */}
          {EDGES.map((edge, i) => {
            const src = nodes.find((n) => n.id === edge.source);
            const tgt = nodes.find((n) => n.id === edge.target);
            if (!src || !tgt) return null;

            const isHighlighted =
              edge.source === activeId || edge.target === activeId;

            return (
              <line
                key={i}
                x1={src.x}
                y1={src.y}
                x2={tgt.x}
                y2={tgt.y}
                stroke={isHighlighted ? "#FF510B" : "rgba(255,255,255,0.1)"}
                strokeWidth={isHighlighted ? 2 : 1}
                strokeOpacity={isHighlighted ? 0.9 : 0.35}
                className="transition-all duration-200"
              />
            );
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const isActive = node.id === activeId;
            const isConnected = connectedIds.has(node.id);
            const radius =
              node.kind === "core" ? 24 : node.kind === "system" ? 16 : 11;

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  setActiveId(node.id);
                  setDraggingId(node.id);
                }}
                onMouseEnter={() => {
                  if (!draggingId) setActiveId(node.id);
                }}
                style={{ cursor: draggingId === node.id ? "grabbing" : "grab" }}
                opacity={isConnected ? 1 : 0.24}
                className="transition-opacity duration-200"
              >
                {/* Glow ring for active node */}
                {isActive && (
                  <circle
                    r={radius + 9}
                    fill="rgba(255, 81, 11, 0.16)"
                    stroke="#FF510B"
                    strokeOpacity={0.45}
                    strokeWidth={1}
                  />
                )}

                <circle
                  r={radius}
                  fill={
                    node.kind === "core"
                      ? "#FF510B"
                      : node.kind === "system"
                      ? "#161616"
                      : "#0f0f0f"
                  }
                  stroke={
                    isActive
                      ? "#FF510B"
                      : node.kind === "system"
                      ? "#F4F0E9"
                      : isConnected
                      ? "#FF510B"
                      : "rgba(255,255,255,0.22)"
                  }
                  strokeWidth={node.kind === "core" ? 0 : isActive ? 2.2 : 1.3}
                />

                {/* Label pill */}
                <text
                  y={radius + 16}
                  textAnchor="middle"
                  fill={
                    isActive
                      ? "#FF510B"
                      : node.kind === "core"
                      ? "#F4F0E9"
                      : isConnected
                      ? "#F4F0E9"
                      : "#888"
                  }
                  fontSize={node.kind === "core" ? 12 : node.kind === "system" ? 11.5 : 10.5}
                  fontWeight={node.kind === "tech" ? 500 : 700}
                  fontFamily="var(--font-mono), monospace"
                  letterSpacing="0.06em"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Live Node Inspector HUD */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-t border-white/[0.06] bg-[#0e0e0e]">
        <div className="min-w-0 font-mono text-xs">
          <span className="text-[#FF510B] font-semibold uppercase">
            NODE // {activeNode.label}
          </span>
          <span className="text-[#666] mx-2">·</span>
          <span className="text-[#777] uppercase text-[11px]">
            {connectedIds.size - 1} LINKS
          </span>
          <p className="font-sans text-xs sm:text-sm text-[#C4C0B8] mt-1">
            {activeNode.detail}
          </p>
        </div>

        {activeNode.sectionHref && (
          <button
            type="button"
            onClick={() => handleJump(activeNode.sectionHref)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-mono text-[11px] uppercase tracking-wider text-[#F4F0E9] hover:text-[#FF510B] bg-[#161616] border border-[#FF510B]/40 hover:border-[#FF510B] transition-colors shrink-0 w-fit"
          >
            <span>Inspect Section</span>
            <ArrowDownRight className="w-3.5 h-3.5 text-[#FF510B]" />
          </button>
        )}
      </div>
    </div>
  );
}
