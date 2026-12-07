// src/app/va/skills/[slug]/page.tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SkillPage from "@/app/va/pages/SkillPage";
import { getSkill, skills } from "@/app/va/data/skills";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return skills.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const skill = getSkill(slug);
  if (!skill) return {};
  return {
    title: `${skill.title} · MNLBytes VA`,
    description: skill.offer,
  };
}

export default async function VASkillRoute({ params }: Props) {
  const { slug } = await params;
  const skill = getSkill(slug);
  if (!skill) notFound();
  return <SkillPage skill={skill} />;
}
