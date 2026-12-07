// src/app/va/data/skills.ts
// Single source of truth for the Skills tabs, the dedicated skill pages and the navbar dropdown.
// Edit copy here; no component changes needed.
//
// Items marked TODO use placeholder wording. Replace them with your real
// numbers, screenshots and client-approved details before going live.

export type SkillSlug = "social-media" | "admin" | "graphics" | "automation";
export type SkillIconKey = "share" | "clipboard" | "palette" | "workflow";

export interface SkillSample {
  title: string;
  caption: string;
  tag: string;
  /** Path under /public, e.g. "/va/social/week-1.png". Omit to show a placeholder tile. */
  src?: string;
  alt?: string;
  /** For workflow-style samples: shows a numbered flow instead of an image. */
  steps?: string[];
}

export interface CaseStudy {
  label: "Case study" | "Sample workflow";
  title: string;
  context: string;
  problem: string;
  approach: string[];
  outcome: string[];
  /** Only rendered when present. Add real, measured numbers only. */
  metrics?: { value: string; label: string }[];
  tools: string[];
}

export interface Skill {
  slug: SkillSlug;
  /** Short label for tabs and the navbar */
  tabLabel: string;
  icon: SkillIconKey;
  title: string;
  /** One line shown in the navbar dropdown */
  tagline: string;
  problem: string;
  offer: string;
  services: string[];
  tools: string[];
  hero: {
    badge: string;
    headingLine1: string;
    headingLine2: string;
    subtext: string;
    ctaLabel: string;
    pills: string[];
  };
  samples: SkillSample[];
  caseStudy: CaseStudy;
}

export const skills: Skill[] = [
  {
    slug: "social-media",
    tabLabel: "Social Media",
    icon: "share",
    title: "Social Media Management",
    tagline: "Consistent, on-brand content every week",
    problem:
      "Posting only when there's spare time leaves feeds inconsistent, off-brand and easy to scroll past.",
    offer:
      "I plan the content, design the posts and keep a weekly theme schedule running, so your brand shows up consistently without you chasing it.",
    services: [
      "Weekly theme schedules and content calendars",
      "Captions and post copy in your brand voice",
      "Designed graphics for feeds, stories and announcements",
      "Podcast, event and promo content",
      "Posts prepared for your approval before anything goes live",
    ],
    tools: ["Canva", "Figma", "Google Sheets", "Google Calendar"],
    hero: {
      badge: "Social Media",
      headingLine1: "Show up consistently,",
      headingLine2: "without the scramble",
      subtext:
        "A planned calendar, designed posts and a steady weekly rhythm, so your audience always has a reason to follow along.",
      ctaLabel: "Plan My Content",
      pills: ["Content Calendar", "Post Design", "Weekly Themes"],
    },
    samples: [
      {
        title: "Weekly theme post",
        caption: "A feed post from a structured weekly theme schedule.",
        tag: "Feed post",
        // src: "/va/social/weekly-theme.png",
      },
      {
        title: "Announcement graphic",
        caption: "A clean, on-brand announcement built to stop the scroll.",
        tag: "Announcement",
        // src: "/va/social/announcement.png",
      },
      {
        title: "Content calendar",
        caption: "A month planned in one sheet: theme, copy, visual and date.",
        tag: "Planning",
        // src: "/va/social/calendar.png",
      },
    ],
    caseStudy: {
      label: "Case study",
      title: "A weekly theme schedule for two business brands",
      context: "Light Of Gold PR and Gold Business Connect",
      problem:
        "Content went out in bursts, so both brands needed a repeatable rhythm and a consistent look.",
      approach: [
        "Set up a structured weekly theme schedule so every day has a purpose.",
        "Designed and prepared the social content to match each brand.",
        "Kept the schedule running week after week.",
      ],
      outcome: [
        // TODO: confirm wording with the clients and add real results if you have them.
        "A repeatable weekly posting rhythm instead of ad hoc posts.",
        "Content that stays consistent across both brands.",
      ],
      tools: ["Canva", "Google Sheets"],
    },
  },
  {
    slug: "admin",
    tabLabel: "Admin Tasks",
    icon: "clipboard",
    title: "Admin & Executive Support",
    tagline: "Inbox, calendar and follow-ups handled",
    problem:
      "Overflowing inboxes, double-booked calendars and forgotten follow-ups quietly eat the hours you need for real work.",
    offer:
      "I run the day-to-day: triaging email, managing your calendar, preparing meetings and tracking every follow-up to done.",
    services: [
      "Inbox triage and reply drafts for your approval",
      "Calendar management and scheduling",
      "Meeting prep, notes and follow-up tracking",
      "Task and deadline tracking",
      "SOPs, checklists and organized documents",
    ],
    tools: ["Gmail", "Outlook", "Google Calendar", "Calendly", "Asana", "Slack"],
    hero: {
      badge: "Admin Tasks",
      headingLine1: "Take the busywork",
      headingLine2: "off your plate",
      subtext:
        "Reliable day-to-day support so nothing slips, your calendar stays clean and you can focus on the work only you can do.",
      ctaLabel: "Get Admin Support",
      pills: ["Inbox", "Scheduling", "Follow-ups"],
    },
    samples: [
      {
        title: "Scheduling reply",
        caption: "A short, friendly reschedule reply with clear time options.",
        tag: "Email draft",
      },
      {
        title: "Meeting notes",
        caption: "Decisions, owners and deadlines in one clean page.",
        tag: "Meeting prep",
      },
      {
        title: "Weekly task board",
        caption: "Priorities, owners and due dates, easy to scan.",
        tag: "Task tracking",
      },
    ],
    caseStudy: {
      // Illustrative until you add a real client example. Rename the label to
      // "Case study" and fill in the details when you do.
      label: "Sample workflow",
      title: "From a crowded inbox to a clear day",
      context: "An example of how I'd set up support for a busy founder",
      problem:
        "Client requests, scheduling threads and follow-ups pile up in one inbox, so deadlines get missed.",
      approach: [
        "Sort email into action, waiting and reference.",
        "Draft replies and propose calendar changes for approval.",
        "Log every follow-up with an owner and due date, and review it weekly.",
      ],
      outcome: [
        "One place to see what needs a decision.",
        "Fewer missed follow-ups and faster replies.",
      ],
      tools: ["Gmail", "Google Calendar", "Asana"],
    },
  },
  {
    slug: "graphics",
    tabLabel: "Graphics",
    icon: "palette",
    title: "Graphic Design",
    tagline: "Flyers, promos and polished visuals",
    problem:
      "Rushed or inconsistent visuals make a good business look less credible than it is.",
    offer:
      "I design clean, brand-consistent flyers, promos and presentations that look professional and are ready to publish.",
    services: [
      "Podcast and event promotional flyers",
      "Social media graphics and templates",
      "Presentation and slide design",
      "Reusable brand templates for fast turnarounds",
      "Files delivered in the sizes you need",
    ],
    tools: ["Canva", "Figma", "Google Slides"],
    hero: {
      badge: "Graphics",
      headingLine1: "Visuals that make you",
      headingLine2: "look as good as you are",
      subtext:
        "Clear, on-brand designs for promos, social and slides, delivered ready to publish.",
      ctaLabel: "Request a Design",
      pills: ["Flyers", "Social Graphics", "Slides"],
    },
    samples: [
      {
        title: "Podcast promo flyer",
        caption: "A promotional flyer designed for a podcast episode.",
        tag: "Flyer",
        // src: "/va/graphics/podcast-flyer.png",
      },
      {
        title: "Social template",
        caption: "A reusable template that keeps every post consistent.",
        tag: "Template",
      },
      {
        title: "Slide design",
        caption: "A clean slide layout that's easy to present.",
        tag: "Presentation",
      },
    ],
    caseStudy: {
      label: "Case study",
      title: "Podcast promotional flyers",
      context: "Promotional designs for podcast episodes",
      problem:
        "Each episode needed a fresh promo that still looked like part of the same show.",
      approach: [
        "Built a consistent layout the show could reuse.",
        "Swapped in episode details and visuals for each flyer.",
        "Exported in the sizes needed for sharing.",
      ],
      outcome: [
        // TODO: add the show name and any results once approved.
        "A recognizable look across episodes.",
        "Faster turnaround on each new promo.",
      ],
      tools: ["Canva", "Figma"],
    },
  },
  {
    slug: "automation",
    tabLabel: "Automation",
    icon: "workflow",
    title: "Workflow Automation",
    tagline: "Cut repetitive work and copy-paste errors",
    problem:
      "Repetitive reports, manual emails and copy-paste steps cost hours every week and invite mistakes.",
    offer:
      "I find the real bottleneck and build the simplest reliable fix, using Excel, VBA, Power Automate and Outlook, so the routine work runs itself.",
    services: [
      "Email and report automation",
      "Excel and VBA tools for repetitive spreadsheet work",
      "Power Automate flows for notifications and routing",
      "Spreadsheet cleanup and standardized templates",
      "Documentation so your team can maintain it",
    ],
    tools: ["Excel", "Power Automate", "Outlook", "Google Sheets"],
    hero: {
      badge: "Automation",
      headingLine1: "Stop doing it by hand,",
      headingLine2: "let it run itself",
      subtext:
        "I turn repetitive reports, emails and spreadsheet chores into simple, reliable workflows that save you hours.",
      ctaLabel: "Automate My Workflow",
      pills: ["Excel & VBA", "Power Automate", "Outlook"],
    },
    samples: [
      {
        title: "Weekly report workflow",
        caption: "Numbers go from source sheets to a ready report with no retyping.",
        tag: "Example workflow",
        steps: [
          "Data lands in the source sheets",
          "A formula or VBA step cleans and combines it",
          "The report refreshes in one summary tab",
          "A draft email is prepared for your approval",
        ],
      },
      {
        title: "Request routing flow",
        caption: "Incoming emails are sorted and the right person is notified.",
        tag: "Example workflow",
        steps: [
          "A request arrives in Outlook",
          "Power Automate checks the sender and subject",
          "It files the request and notifies the owner",
        ],
      },
      {
        title: "Spreadsheet cleanup tool",
        caption: "Messy exports become consistent, ready-to-use data.",
        tag: "Example workflow",
        steps: [
          "Paste or import the raw export",
          "A macro standardizes columns and formats",
          "Errors are flagged for a quick review",
        ],
      },
    ],
    caseStudy: {
      label: "Case study",
      title: "Email and report automation",
      context: "Business Analyst Internship at Schneider Electric, 2024",
      problem:
        "Recurring emails and reports depended on manual steps that were slow and easy to get wrong.",
      approach: [
        "Mapped the existing steps to find what was repetitive.",
        "Built the automation with Excel, VBA and Power Automate.",
        "Connected it to Outlook so the routine emails ran from the workflow.",
      ],
      outcome: [
        // TODO: add a measured result (hours saved per week, errors removed) if you can share one.
        "Recurring emails and reports run from a repeatable workflow instead of manual steps.",
      ],
      tools: ["Excel", "VBA", "Power Automate", "Outlook"],
    },
  },
];

export const skillsBySlug: Record<SkillSlug, Skill> = Object.fromEntries(
  skills.map((s) => [s.slug, s])
) as Record<SkillSlug, Skill>;

export function getSkill(slug: string): Skill | undefined {
  return skills.find((s) => s.slug === slug);
}
