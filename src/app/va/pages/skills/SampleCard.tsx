// src/app/va/pages/skill/SampleCard.tsx
"use client";

import Image from "next/image";
import type { SkillIconKey, SkillSample } from "@/app/va/data/skills";
import SkillIcon from "./SkillIcon";

export default function SampleCard({
  sample,
  icon,
  compact = false,
}: {
  sample: SkillSample;
  icon: SkillIconKey;
  compact?: boolean;
}) {
  const steps = sample.steps ? (compact ? sample.steps.slice(0, 3) : sample.steps) : null;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/60 bg-white shadow-sm">
      <div className="relative aspect-4/3 w-full overflow-hidden bg-[#f7f5fb]">
        {sample.src ? (
          <Image
            src={sample.src}
            alt={sample.alt ?? sample.title}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover"
          />
        ) : steps ? (
          <ol className="flex h-full flex-col justify-center gap-2.5 p-4">
            {steps.map((step, i) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-linear-to-b from-[#A855F7] to-[#8300FF] text-[11px] font-semibold text-white">
                  {i + 1}
                </span>
                <span className="text-xs leading-snug text-slate-600">{step}</span>
              </li>
            ))}
          </ol>
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 bg-linear-to-br from-[#f7f5fb] to-[#efeaf9]">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f3e8fd]">
              <SkillIcon name={icon} size={22} className="text-[#8300FF]" />
            </div>
            <span className="text-xs text-slate-400">Sample coming soon</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="w-fit rounded-full bg-[#f3e8fd] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#8300FF]">
          {sample.tag}
        </span>
        <h3 className="text-sm font-semibold text-[#1a1533]">{sample.title}</h3>
        {!compact && (
          <p className="text-sm leading-relaxed text-slate-500">{sample.caption}</p>
        )}
      </div>
    </div>
  );
}
