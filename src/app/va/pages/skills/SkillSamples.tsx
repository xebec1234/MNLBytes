// src/app/va/pages/skill/SkillSamples.tsx
"use client";

import { motion } from "framer-motion";
import type { Skill } from "@/app/va/data/skills";
import SampleCard from "./SampleCard";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function SkillSamples({ skill }: { skill: Skill }) {
  return (
    <section id="samples" className="w-full px-6 py-24 md:px-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeInUp}
          className="flex flex-col items-start"
        >
          <h2 className="text-[42px] font-bold leading-[1.1] text-[#1a1533] md:text-[52px]">
            Work{" "}
            <span className="bg-linear-to-b from-[#A855F7] to-[#8300FF] bg-clip-text text-transparent">
              samples.
            </span>
          </h2>
          <div className="mb-6 mt-4 h-1 w-16 rounded-full bg-linear-to-r from-[#A855F7] to-[#8300FF]" />
          <p className="max-w-2xl text-slate-600">{skill.problem}</p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {skill.samples.map((sample, i) => (
            <motion.div
              key={sample.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
              transition={{ delay: i * 0.15 }}
            >
              <SampleCard sample={sample} icon={skill.icon} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
