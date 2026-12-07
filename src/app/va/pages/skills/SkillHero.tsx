// src/app/va/pages/skill/SkillHero.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import type { Skill } from "@/app/va/data/skills";
import SkillIcon from "./SkillIcon";

export default function SkillHero({ skill }: { skill: Skill }) {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], [0, 150]);
  const iconY = useTransform(scrollY, [0, 500], [0, -80]);
  const { hero } = skill;

  return (
    <section
      id="va-go"
      className="relative flex min-h-[85vh] flex-col items-center justify-center gap-1.5 overflow-hidden px-4 pb-16 pt-36 text-center"
    >
      {/* Background */}
      <motion.div
        style={{ y: bgY }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src="/hero-bg.svg"
          alt=""
          fill
          priority
          className="scale-105 object-cover object-right opacity-30 sm:scale-100 sm:object-center"
        />
        <div className="absolute inset-0 bg-linear-to-b from-white via-transparent to-white" />
      </motion.div>

      {/* Floating icon */}
      <motion.div
        style={{ y: iconY }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute -right-6 bottom-10 sm:right-24 sm:top-1/3"
      >
        <div className="flex h-32 w-32 items-center justify-center rounded-[36px] bg-white/30 shadow-[8px_8px_20px_rgba(0,0,0,0.15),-8px_-8px_20px_rgba(255,255,255,0.6)] backdrop-blur-md sm:h-44 sm:w-44">
          <SkillIcon name={skill.icon} size={64} className="text-[#8300FF]" />
        </div>
      </motion.div>

      {/* Back link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="relative mb-4"
      >
        <Link
          href="/va#va-skills"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-violet-700"
        >
          <ArrowLeft size={16} />
          All skills
        </Link>
      </motion.div>

      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-4 py-2 backdrop-blur-md"
      >
        <span className="h-2 w-2 rounded-full bg-[#A855F7]" />
        <span className="text-xs font-semibold uppercase tracking-widest text-slate-600">
          {hero.badge}
        </span>
      </motion.div>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative text-[35px] font-bold leading-[1.3] text-[#1a1533] sm:text-[3.5vw]"
      >
        {hero.headingLine1} <br />
        <span className="bg-linear-to-b from-[#A855F7] to-[#8300FF] bg-clip-text text-transparent">
          {hero.headingLine2}
        </span>
      </motion.h1>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="z-10 mt-2 max-w-3xl text-[15px] leading-snug text-gray-600 sm:mt-4 sm:text-[20px]"
      >
        {hero.subtext}
      </motion.p>

      {/* Pills */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative mt-8 hidden gap-6 sm:flex"
      >
        {hero.pills.map((pill) => (
          <div
            key={pill}
            className="flex h-10 items-center justify-center rounded-2xl bg-white/30 px-6 shadow-[8px_8px_20px_rgba(0,0,0,0.15),-8px_-8px_20px_rgba(255,255,255,0.6)] backdrop-blur-md"
          >
            <p className="text-lg font-medium">{pill}</p>
          </div>
        ))}
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7 }}
        className="relative mt-8 flex flex-wrap items-center justify-center gap-4"
      >
        <a
          href="#contact"
          className="rounded-2xl border border-white/20 bg-linear-to-b from-[#A855F7]/70 to-[#8300FF]/70 px-6 py-3 text-lg font-medium text-white shadow-lg shadow-[#0000001a] backdrop-blur-md transition-all duration-300 hover:from-[#A855F7]/80 hover:to-[#8300FF]/80"
        >
          {hero.ctaLabel}
        </a>
        <a
          href="#samples"
          className="rounded-2xl border border-slate-200/60 bg-white px-6 py-3 text-lg font-medium text-slate-700 shadow-sm transition-colors hover:border-slate-300 hover:text-violet-700"
        >
          See samples
        </a>
      </motion.div>
    </section>
  );
}
