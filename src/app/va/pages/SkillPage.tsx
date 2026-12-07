// src/app/va/pages/SkillPage.tsx
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Banner from "@/components/container/Banner";
import Footer from "@/components/navigation/Footer";
import { skills, type Skill } from "@/app/va/data/skills";
import SkillHero from "./skills/SkillHero";
import SkillSamples from "./skills/SkillSamples";
import SkillCaseStudy from "./skills/SkillCaseStudy";
import SkillIcon from "./skills/SkillIcon";

export default function SkillPage({ skill }: { skill: Skill }) {
  const others = skills.filter((s) => s.slug !== skill.slug);

  return (
    <div>
      <SkillHero skill={skill} />
      <SkillSamples skill={skill} />
      <SkillCaseStudy skill={skill} />

      {/* Other skills */}
      <section className="w-full px-6 py-16 md:px-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-6">
          <h2 className="text-2xl font-bold text-[#1a1533]">
            More ways I can help
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/va/skills/${s.slug}`}
                className="group flex items-start gap-4 rounded-2xl border border-slate-200/60 bg-white p-5 shadow-sm transition-colors hover:border-slate-300"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3e8fd]">
                  <SkillIcon name={s.icon} size={20} className="text-[#8300FF]" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[#1a1533]">{s.title}</p>
                  <p className="text-sm text-slate-500">{s.tagline}</p>
                </div>
                <ArrowRight
                  size={18}
                  className="mt-1 text-slate-400 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#8300FF]"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="w-full px-6 pb-24 md:px-16">
        <Banner
          badge="Let's Work Together"
          headingLine1="Have this problem?"
          headingLine2="Let's fix it."
          subtext={skill.offer}
          ctaLabel={skill.hero.ctaLabel}
        />
      </section>

      {/* Contact */}
      <section id="contact" className="h-[50vh] bg-[#f2f1f3]">
        <Footer />
      </section>
    </div>
  );
}
