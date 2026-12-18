import { portfolioData } from "@/data/portfolio";

export interface KnowledgeChunk {
  id: string;
  title: string;
  href?: string;
  keywords: string[];
  content: string;
}

const chunks: KnowledgeChunk[] = [
  {
    id: "identity",
    title: "About Dev Maheshwari",
    href: "/#about",
    keywords: [
      "who",
      "dev",
      "maheshwari",
      "about",
      "location",
      "noida",
      "india",
      "role",
      "bio",
      "designer",
      "developer",
    ],
    content: `${portfolioData.personal.fullName} is a ${portfolioData.personal.roleLines.join(" ")} based in ${portfolioData.personal.locationBottom}. ${portfolioData.personal.aboutPhrase} ${portfolioData.personal.aboutSubtext}`,
  },
  {
    id: "experience",
    title: "Experience Timeline",
    href: "/#testimonials",
    keywords: [
      "experience",
      "work",
      "job",
      "undergrads",
      "media",
      "timeline",
      "june",
      "2026",
      "current",
      "position",
      "role",
    ],
    content: portfolioData.experienceTimeline
      .map(
        (m) =>
          `${m.period}: ${m.role} at ${m.company} — ${m.description}`
      )
      .join(" | "),
  },
  {
    id: "education",
    title: "Education",
    href: "/#testimonials",
    keywords: [
      "education",
      "college",
      "university",
      "btech",
      "jiit",
      "jaypee",
      "ecm",
      "degree",
      "student",
      "year",
    ],
    content: `${portfolioData.education.degree} at ${portfolioData.education.institution} (${portfolioData.education.period}).`,
  },
  {
    id: "skills",
    title: "Skills & Tech Stack",
    href: "/#work",
    keywords: [
      "skills",
      "tech",
      "stack",
      "tools",
      "languages",
      "react",
      "next",
      "typescript",
      "python",
      "node",
      "figma",
      "gsap",
      "docker",
      "ai",
      "claude",
      "codex",
      "antigravity",
      "photoshop",
      "firefly",
      "leetcode",
    ],
    content: `Core languages, frameworks & tools: ${[
      ...portfolioData.techRow1,
      ...portfolioData.techRow2,
    ]
      .map((t) => `${t.name} (${t.category})`)
      .join(", ")}.`,
  },
  ...portfolioData.projects.map((p) => ({
    id: `project-${p.slug}`,
    title: p.title,
    href: `/work/${p.slug}`,
    keywords: [
      p.slug,
      p.title.toLowerCase(),
      p.category.toLowerCase(),
      ...(p.caseStudy?.tools.map((t) => t.toLowerCase()) ?? []),
      "project",
      "case study",
    ],
    content: p.caseStudy
      ? `${p.title} (${p.year}, ${p.category}) — ${p.caseStudy.subtitle} Role: ${p.caseStudy.role}. Tools: ${p.caseStudy.tools.join(", ")}. Problem: ${p.caseStudy.problem} Insight: ${p.caseStudy.insight} Key outcomes: ${p.caseStudy.metrics.map((m) => `${m.value} ${m.label}`).join(", ")}.`
      : `${p.title} (${p.year}, ${p.category}).`,
  })),
  {
    id: "endorsement",
    title: "Manager Endorsement",
    href: "/#testimonials",
    keywords: [
      "testimonial",
      "endorsement",
      "review",
      "rrituraj",
      "bohidar",
      "manager",
      "feedback",
      "recommendation",
    ],
    content: portfolioData.testimonials
      .map(
        (t) =>
          `"${t.quote}" — ${t.author}, ${t.role} at ${t.company} (${t.source ?? ""} ${t.date ?? ""}).`
      )
      .join(" "),
  },
  {
    id: "contact",
    title: "Contact & Resume",
    href: "/#contact",
    keywords: [
      "contact",
      "email",
      "phone",
      "hire",
      "reach",
      "resume",
      "cv",
      "github",
      "linkedin",
      "behance",
      "social",
      "available",
    ],
    content: `Email: ${portfolioData.personal.email} | Phone: ${portfolioData.personal.phone} | Resume: ${portfolioData.personal.resumeUrl} | Socials: ${portfolioData.socials.map((s) => `${s.name} (${s.href})`).join(", ")}.`,
  },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

export function retrieveRelevantChunks(
  query: string,
  topK = 3
): KnowledgeChunk[] {
  const queryTokens = tokenize(query);
  if (queryTokens.length === 0) return chunks.slice(0, topK);

  const scored = chunks.map((chunk) => {
    const haystack = `${chunk.title} ${chunk.keywords.join(" ")} ${chunk.content}`.toLowerCase();
    let score = 0;
    for (const token of queryTokens) {
      if (chunk.keywords.some((k) => k.includes(token))) score += 3;
      if (chunk.title.toLowerCase().includes(token)) score += 3;
      if (haystack.includes(token)) score += 1;
    }
    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((s) => s.score > 0).slice(0, topK);
  return top.length > 0 ? top.map((s) => s.chunk) : chunks.slice(0, topK);
}

export function buildLocalRagReply(
  query: string,
  retrieved: KnowledgeChunk[]
): string {
  const q = query.toLowerCase();

  if (q.includes("swaraj") || q.includes("hospital") || q.includes("opd")) {
    const swaraj = chunks.find((c) => c.id === "project-swaraj-hospital");
    if (swaraj) {
      return `**Swaraj Hospital** is a live commercial healthcare & OPD booking platform built by Dev (via Undergrads Media).\n\n• **Architecture:** 3 interconnected interfaces — Patient Portal, Admin Dashboard, and Super Admin Dashboard (6 modules including OPD Bookings, Callback Leads, Doctor Directory, Careers, and Blog CMS).\n• **Tech Stack:** React, TypeScript, Tailwind CSS, Node.js, Express, Prisma, PostgreSQL, Twilio SMS OTP, and Razorpay.\n• **Live Site:** https://www.swarajhospital.in/`;
    }
  }

  if (q.includes("classroom") || q.includes("google") || q.includes("anxiety")) {
    const gc = chunks.find((c) => c.id === "project-google-classroom-redesign");
    if (gc) {
      return `**Google Classroom Redesign (Fixing the Classroom Anxiety Loop)** focuses on turning an ambiguous 11:57 PM submission flow into a deterministic **trust UI**.\n\n• **Research:** 12 students & 3 educators studied, 48 app store reviews analyzed, and 82% of interviewees reported accidentally submitting twice.\n• **Key Fixes:** Live determinate upload progress, slow-network reassurance banners with one-tap Retry, and reversible unsubmit confirmation.\n• **Validated Impact:** 100% task completion, 92% higher confidence, 4.6/5 satisfaction (up from 2/5), and 80% less anxiety.`;
    }
  }

  if (
    q.includes("experience") ||
    q.includes("education") ||
    q.includes("jiit") ||
    q.includes("undergrads")
  ) {
    return `• **Current Role:** UI/UX Designer & Full Stack Developer at **Undergrads Media** (Present) — expanded from UI Designer & Developer (joined June 2026).\n• **Education:** ${portfolioData.education.degree} at **${portfolioData.education.institution}** (${portfolioData.education.period}).\n• **Endorsement:** Rrituraj Bohidar (Marketing & Operations, Undergrads Media) highlighted Dev's ownership, empathy, and ability to ship standout digital products.`;
  }

  return retrieved.map((c) => `**${c.title}:** ${c.content}`).join("\n\n");
}
