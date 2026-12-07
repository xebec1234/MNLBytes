// src/app/va/pages/skill/SkillCaseStudy.tsx
"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/app/va/data/skills";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

function Column({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-3">
      <h4 className="text-xs font-bold uppercase tracking-widest text-[#8300FF]">
        {title}
      </h4>
      <ul className="flex flex-col gap-2.5">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
            <span className="text-sm leading-relaxed text-slate-600">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SkillCaseStudy({ skill }: { skill: Skill }) {
  const cs = skill.caseStudy;

  return (
    <section id="case-study" className="w-full px-6 py-24 md:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="flex flex-col items-start"
        >
          <h2 className="text-[42px] font-bold leading-[1.1] text-[#1a1533] md:text-[52px]">
            {cs.label === "Case study" ? "Case " : "Sample "}
            <span className="bg-linear-to-b from-[#A855F7] to-[#8300FF] bg-clip-text text-transparent">
              {cs.label === "Case study" ? "study." : "workflow."}
            </span>
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-linear-to-r from-[#A855F7] to-[#8300FF]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex flex-col gap-8 rounded-3xl border border-slate-200/60 bg-white p-7 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.06)] md:p-10"
        >
          <div className="flex flex-col gap-2">
            <span className="w-fit rounded-full bg-[#f3e8fd] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#8300FF]">
              {cs.label}
            </span>
            <h3 className="text-2xl font-bold text-[#1a1533] md:text-3xl">
              {cs.title}
            </h3>
            <p className="text-sm text-slate-500">{cs.context}</p>
          </div>

          {cs.metrics && cs.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {cs.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex flex-col gap-1 md:border-l md:border-slate-100 md:pl-5 md:first:border-l-0 md:first:pl-0"
                >
                  <span className="text-3xl font-bold text-[#8300FF]">
                    {m.value}
                  </span>
                  <span className="text-xs text-slate-500">{m.label}</span>
                </div>
              ))}
            </div>
          )}

          <div className="grid gap-8 md:grid-cols-3">
            <Column title="The problem" items={[cs.problem]} />
            <Column title="What I did" items={cs.approach} />
            <Column title="The outcome" items={cs.outcome} />
          </div>

          <div className="flex flex-wrap gap-2 border-t border-slate-100 pt-6">
            {cs.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs text-slate-600"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
