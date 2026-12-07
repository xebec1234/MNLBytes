
// src/app/va/pages/skill/SkillIcon.tsx
import {
  ClipboardList,
  Palette,
  Share2,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { SkillIconKey } from "@/app/va/data/skills";

const icons: Record<SkillIconKey, LucideIcon> = {
  share: Share2,
  clipboard: ClipboardList,
  palette: Palette,
  workflow: Workflow,
};

export default function SkillIcon({
  name,
  size = 20,
  className,
}: {
  name: SkillIconKey;
  size?: number;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon size={size} className={className} aria-hidden="true" />;
}
