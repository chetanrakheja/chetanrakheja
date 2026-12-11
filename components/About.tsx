"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const statusItems = [
  { label: "Currently at", value: "Iris Software Pvt. Ltd." },
  { label: "Client", value: "National Australia Bank (NAB)" },
  { label: "Experience", value: "7+ years" },
  { label: "Location", value: "New Delhi, India" },
  {
    label: "Focus",
    value: "Multi-agent orchestration · Agent tooling & MCP · Verification harnesses",
  },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <h2 className="font-mono text-xs text-[var(--accent)] uppercase tracking-widest mb-3">
            About
          </h2>
          <h3 className="text-3xl font-semibold text-[var(--fg)] mb-12">
            Building reliability into AI systems.
          </h3>

          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Text */}
            <div className="lg:col-span-3 space-y-5 text-[var(--muted)] leading-relaxed text-[0.95rem]">
              <p>
                I&apos;m an AI engineer with 7+ years of Python automation, REST
                API tooling, and distributed-system validation behind me. I&apos;m
                currently at Iris Software Pvt. Ltd., on the National Australia
                Bank (NAB) engagement, where I prototyped MCP-compatible agent
                tooling that runs multi-step API workflows and verifies database
                state.
              </p>
              <p>
                My focus is multi-agent engineering: Claude, Codex and Gemini
                with clear roles, task-based routing, and an independent
                reviewer from a different vendor than the author. Around that,
                I build typed read-only MCP tools and CLIs, and agent skills
                that turn repeated mistakes into enforced checks.
              </p>
              <p>
                My test-engineering background is the differentiator: I assume
                the happy path works and look for what nobody checked. That
                means mutation testing with deliberate failures, property-based
                invariants, and verification harnesses that do not depend on the
                model behaving.
              </p>
            </div>

            {/* Status card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
              className="lg:col-span-2"
            >
              <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
                {statusItems.map((item) => (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <span className="font-mono text-[10px] text-[var(--muted)] uppercase tracking-wider">
                      {item.label}
                    </span>
                    <span className="text-sm text-[var(--fg)]">{item.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
