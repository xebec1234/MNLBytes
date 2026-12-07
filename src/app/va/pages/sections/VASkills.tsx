// src/app/va/pages/sections/VASkills.tsx
"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { skills } from "@/app/va/data/skills";
import SkillIcon from "../skills/SkillIcon";
import SampleCard from "../skills/SampleCard";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const VASkills = () => {
  const [activeSlug, setActiveSlug] = useState(skills[0].slug);
  const baseId = useId();
  const active = skills.find((s) => s.slug === activeSlug) ?? skills[0];

  return (
    <section
      id="va-skills"
      className="relative w-full overflow-hidden px-6 py-24 md:px-16"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="flex flex-col items-start"
        >
          <h2 className="text-[42px] font-bold leading-[1.1] text-[#1a1533] md:text-[52px]">
            What I can{" "}
            <span className="bg-linear-to-b from-[#A855F7] to-[#8300FF] bg-clip-text text-transparent">
              take off your plate.
            </span>
          </h2>
          <div className="mb-6 mt-4 h-1 w-16 rounded-full bg-linear-to-r from-[#A855F7] to-[#8300FF]" />
          <p className="max-w-2xl text-slate-600">
            Pick a problem you&apos;re stuck with. Each area has real samples, a
            case study and a way to get started.
          </p>
        </motion.div>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Skill areas"
          className="-mx-6 flex gap-3 overflow-x-auto px-6 pb-1 md:mx-0 md:px-0"
        >
          {skills.map((skill) => {
            const isActive = skill.slug === activeSlug;
            return (
              <button
                key={skill.slug}
                id={`${baseId}-tab-${skill.slug}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={`${baseId}-panel`}
                onClick={() => setActiveSlug(skill.slug)}
                className={`flex shrink-0 items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-medium transition-all duration-300 ${
                  isActive
                    ? "border-white/20 bg-linear-to-b from-[#A855F7] to-[#8300FF] text-white shadow-lg shadow-[#0000001a]"
                    : "border-slate-200/60 bg-white text-slate-600 hover:border-slate-300 hover:text-violet-700"
                }`}
              >
                <SkillIcon name={skill.icon} size={16} />
                {skill.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.slug}`}
          className="rounded-3xl border border-slate-200/60 bg-white p-7 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.06)] md:p-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="grid gap-10 md:grid-cols-[1.1fr_0.9fr]"
            >
              {/* Left: pitch */}
              <div className="flex flex-col items-start gap-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#f3e8fd]">
                    <SkillIcon
                      name={active.icon}
                      size={20}
                      className="text-[#8300FF]"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a1533] md:text-3xl">
                    {active.title}
                  </h3>
                </div>

                <div className="flex flex-col gap-4">
                  <div>
                    <h4 className="mb-1 text-xs font-bold uppercase tracking-widest text-[#8300FF]">
                      The problem
                    </h4>
                    <p className="leading-relaxed text-slate-600">
                      {active.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="mb-1 text-xs font-bold uppercase tracking-widest text-[#8300FF]">
                      How I help
                    </h4>
                    <p className="leading-relaxed text-slate-600">
                      {active.offer}
                    </p>
                  </div>
                </div>

                <ul className="flex flex-col gap-2.5">
                  {active.services.map((service) => (
                    <li key={service} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f3e8fd]">
                        <Check size={12} className="text-[#8300FF]" />
                      </span>
                      <span className="text-sm text-slate-600">{service}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {active.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-slate-200 bg-white/60 px-3 py-1 text-xs text-slate-600"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/va/skills/${active.slug}`}
                  className="group mt-2 inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-linear-to-b from-[#A855F7]/70 to-[#8300FF]/70 px-6 py-3 text-lg font-medium text-white shadow-lg shadow-[#0000001a] backdrop-blur-md transition-all duration-300 hover:from-[#A855F7]/80 hover:to-[#8300FF]/80"
                >
                  See full page
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>

              {/* Right: sample preview */}
              <div className="grid grid-cols-2 gap-4 self-center">
                {active.samples.slice(0, 3).map((sample, i) => (
                  <div
                    key={sample.title}
                    className={i === 0 ? "col-span-2" : undefined}
                  >
                    <SampleCard sample={sample} icon={active.icon} compact />
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default VASkills;
