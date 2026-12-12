"use client";

import { useState } from "react";
import { Download, ArrowUpRight, Github, Linkedin, Code2, Send, Check } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export default function ContactSection() {
  const { personal } = portfolioData;
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [gmailUrl, setGmailUrl] = useState<string>("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const subject = encodeURIComponent(`[Portfolio] ${formState.subject}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );

    setGmailUrl(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personal.email)}&su=${subject}&body=${body}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;

    setSubmitted(true);
    setFormState({ name: "", email: "", subject: "", message: "" });
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section
      id="contact"
      aria-label="Contact Omkar More"
      className="relative w-full max-w-[1862px] mx-auto px-[clamp(1rem,3vw,3.5rem)] py-[clamp(3.5rem,8vh,7rem)] border-t border-white/[0.06]"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-[clamp(2.5rem,5vh,4rem)] pb-6 border-b border-white/[0.05] gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF510B]" />
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#FF510B]">
              06 / INITIATE CONVERSATION
            </span>
          </div>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,3.25rem)] uppercase tracking-tight text-[#F4F0E9] leading-tight">
            LET&apos;S BUILD SOMETHING EXTRAORDINARY
          </h2>
        </div>
        <p className="font-mono text-[clamp(11px,0.8vw,13px)] text-[#A7A7A7] uppercase tracking-[0.18em] max-w-sm">
          Open for full-stack engineering roles, graph database architecture, and game systems development.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-[clamp(2rem,4vw,3.5rem)] items-stretch">
        {/* Left Column: Direct Inquiries & Verification Details */}
        <div className="lg:col-span-5 flex flex-col gap-5 min-w-0">
          {/* Email Card */}
          <div className="p-[clamp(1.25rem,2vw,1.75rem)] rounded-2xl bg-[#0e0e0e] border border-white/[0.08] hover:border-[#FF510B]/50 transition-colors min-w-0">
            <div className="flex items-center justify-between mb-3 gap-2">
              <span className="font-mono text-[11px] text-[#A7A7A7] uppercase tracking-wider shrink-0">
                PRIMARY EMAIL
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-mono text-[11px] text-[#FF510B] hover:text-white transition-colors shrink-0"
              >
                {copiedEmail ? "COPIED ✓" : "COPY ADDRESS"}
              </button>
            </div>
            <a
              href={`mailto:${personal.email}`}
              className="font-serif text-[clamp(1.1rem,1.8vw,1.5rem)] text-[#F4F0E9] hover:text-[#FF510B] transition-colors break-all block"
            >
              {personal.email}
            </a>
          </div>

          {/* Phone & Location Bento */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 sm:p-5 rounded-xl bg-[#0e0e0e] border border-white/[0.06] min-w-0">
              <span className="font-mono text-[10px] text-[#888] uppercase tracking-wider block mb-1">
                TELEPHONE
              </span>
              <a
                href={`tel:${personal.phone.replace(/\s+/g, "")}`}
                className="font-mono text-xs sm:text-sm text-[#F4F0E9] hover:text-[#FF510B] transition-colors truncate block"
              >
                {personal.phone}
              </a>
            </div>

            <div className="p-4 sm:p-5 rounded-xl bg-[#0e0e0e] border border-white/[0.06] min-w-0">
              <span className="font-mono text-[10px] text-[#888] uppercase tracking-wider block mb-1">
                LOCATION
              </span>
              <p className="font-mono text-xs sm:text-sm text-[#F4F0E9] truncate">
                {personal.location}
              </p>
            </div>
          </div>

          {/* Resume Download Action */}
          <div className="p-[clamp(1.25rem,2vw,1.5rem)] rounded-2xl bg-[#111111] border border-[#FF510B]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-w-0">
            <div className="min-w-0">
              <h4 className="font-serif text-base sm:text-lg text-[#F4F0E9]">
                Official Resume
              </h4>
              <p className="text-xs text-[#A7A7A7] mt-0.5">
                PDF format · Complete verified credentials & academic record
              </p>
            </div>
            <a
              href="/resume.pdf"
              download="Omkar_More_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider text-white bg-[#FF510B] hover:bg-[#ff682b] hover:shadow-[0_0_20px_rgba(255,81,11,0.4)] transition-all font-medium whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>

          {/* Social Presence Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <a
              href={personal.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-[#0e0e0e] border border-white/[0.06] hover:border-white/[0.2] flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C4C0B8] hover:text-white transition-colors min-w-0"
            >
              <Github className="w-4 h-4 shrink-0" />
              <span className="truncate">GitHub</span>
              <ArrowUpRight className="w-3 h-3 text-[#FF510B] shrink-0" />
            </a>

            <a
              href={personal.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-[#0e0e0e] border border-white/[0.06] hover:border-white/[0.2] flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C4C0B8] hover:text-white transition-colors min-w-0"
            >
              <Linkedin className="w-4 h-4 shrink-0" />
              <span className="truncate">LinkedIn</span>
              <ArrowUpRight className="w-3 h-3 text-[#FF510B] shrink-0" />
            </a>

            <a
              href={personal.socials.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-xl bg-[#0e0e0e] border border-white/[0.06] hover:border-white/[0.2] flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-wider text-[#C4C0B8] hover:text-white transition-colors min-w-0"
            >
              <Code2 className="w-4 h-4 shrink-0" />
              <span className="truncate">LeetCode</span>
              <ArrowUpRight className="w-3 h-3 text-[#FF510B] shrink-0" />
            </a>
          </div>

          {/* Availability & Response Status Card */}
          <div className="flex-1 flex flex-col justify-center p-4 sm:p-5 rounded-2xl bg-[#0e0e0e] border border-white/[0.06] min-w-0">
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-400 font-medium">
                  OPEN FOR OPPORTUNITIES
                </span>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#777]">
                2026 – 2027
              </span>
            </div>
            <p className="font-sans text-xs sm:text-sm text-[#C4C0B8] leading-relaxed">
              Full-stack engineering, GraphRAG / AI pipelines, and Unity game systems. Open to remote roles &amp; relocation — typically replies within 24 hours.
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Editorial Dispatch Form */}
        <div className="lg:col-span-7 min-w-0">
          <div className="h-full p-[clamp(1.5rem,3vw,2.5rem)] rounded-2xl bg-[#0e0e0e]/80 border border-white/[0.08] backdrop-blur-sm min-w-0">
            <h3 className="font-serif text-[clamp(1.25rem,2vw,1.6rem)] text-[#F4F0E9] mb-1">
              Send a Direct Dispatch
            </h3>
            <p className="font-mono text-xs text-[#888] mb-6 uppercase tracking-wider">
              All messages route directly to omkarmore6488@gmail.com
            </p>

            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#FF510B]/20 text-[#FF510B] border border-[#FF510B] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-serif text-xl sm:text-2xl text-[#F4F0E9]">
                  Transmission Dispatched
                </h4>
                <p className="text-xs sm:text-sm text-[#A7A7A7] max-w-md mx-auto">
                  Your default email app should open with the draft ready. If nothing opened, use Gmail directly in your browser:
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <a
                    href={gmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider text-white bg-[#FF510B] hover:bg-[#ff682b] transition-colors"
                  >
                    <span>Open in Gmail</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider text-[#A7A7A7] hover:text-[#F4F0E9] border border-white/[0.1] hover:border-white/[0.25] transition-colors"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#A7A7A7] mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="Omkar More"
                      className="w-full bg-[#141414] border border-white/[0.08] focus:border-[#FF510B] focus:outline-none rounded-xl px-4 py-2.5 sm:py-3 font-mono text-xs text-[#F4F0E9] placeholder:text-[#555] transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-[#A7A7A7] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="omkarmore6488@gmail.com"
                      className="w-full bg-[#141414] border border-white/[0.08] focus:border-[#FF510B] focus:outline-none rounded-xl px-4 py-2.5 sm:py-3 font-mono text-xs text-[#F4F0E9] placeholder:text-[#555] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#A7A7A7] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formState.subject}
                    onChange={(e) =>
                      setFormState({ ...formState, subject: e.target.value })
                    }
                    placeholder="Engineering Role / Project Collaboration"
                    className="w-full bg-[#141414] border border-white/[0.08] focus:border-[#FF510B] focus:outline-none rounded-xl px-4 py-2.5 sm:py-3 font-mono text-xs text-[#F4F0E9] placeholder:text-[#555] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block font-mono text-[11px] uppercase tracking-wider text-[#A7A7A7] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) =>
                      setFormState({ ...formState, message: e.target.value })
                    }
                    placeholder="Describe your inquiry or opportunity..."
                    className="w-full bg-[#141414] border border-white/[0.08] focus:border-[#FF510B] focus:outline-none rounded-xl px-4 py-2.5 sm:py-3 font-mono text-xs text-[#F4F0E9] placeholder:text-[#555] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full font-mono text-xs uppercase tracking-wider text-white bg-[#FF510B] hover:bg-[#ff682b] hover:shadow-[0_0_20px_rgba(255,81,11,0.35)] transition-all font-medium"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
