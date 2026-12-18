import { NextRequest, NextResponse } from "next/server";
import { portfolioData } from "@/data/portfolio";

interface ProjectMatch {
  slug: string;
  score: number;
  reason: string;
  matchedKeywords: string[];
}

interface MatchResponse {
  overallScore: number;
  summary: string;
  matchedSkills: string[];
  projects: ProjectMatch[];
  mode: "gemini" | "openai" | "semantic-scorer";
}

const ALL_SKILLS = [...portfolioData.techRow1, ...portfolioData.techRow2];

const CONCEPT_GROUPS: { label: string; terms: string[] }[] = [
  {
    label: "Full Stack",
    terms: [
      "full stack",
      "fullstack",
      "full-stack",
      "end-to-end",
      "backend",
      "frontend",
      "api",
      "rest",
      "server",
      "web app",
      "web application",
      "saas",
    ],
  },
  {
    label: "UI/UX & Design",
    terms: [
      "ui",
      "ux",
      "ui/ux",
      "product design",
      "user research",
      "wireframe",
      "prototype",
      "figma",
      "usability",
      "persona",
      "interaction",
      "design system",
      "redesign",
      "visual",
      "accessibility",
    ],
  },
  {
    label: "React / Next.js",
    terms: [
      "react",
      "next",
      "nextjs",
      "next.js",
      "typescript",
      "javascript",
      "tailwind",
      "html",
      "css",
      "spa",
      "responsive",
    ],
  },
  {
    label: "Backend & Data",
    terms: [
      "node",
      "nodejs",
      "node.js",
      "express",
      "prisma",
      "postgres",
      "postgresql",
      "sql",
      "database",
      "orm",
      "auth",
      "authentication",
      "jwt",
      "otp",
      "razorpay",
      "payment",
      "twilio",
    ],
  },
  {
    label: "Dashboards & CMS",
    terms: [
      "dashboard",
      "admin",
      "cms",
      "rbac",
      "role-based",
      "multi-role",
      "portal",
      "booking",
      "management",
      "workflow",
      "operations",
      "analytics",
    ],
  },
  {
    label: "Motion & Brand",
    terms: [
      "animation",
      "motion",
      "gsap",
      "framer",
      "editorial",
      "typography",
      "brand",
      "storytelling",
      "creative",
      "photoshop",
      "firefly",
    ],
  },
  {
    label: "AI & Tooling",
    terms: [
      "ai",
      "ml",
      "llm",
      "python",
      "docker",
      "devops",
      "automation",
      "claude",
      "codex",
      "generative",
      "leetcode",
      "dsa",
      "algorithms",
    ],
  },
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9.+#/\-\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);
}

function buildPortfolioProfile(): string {
  const skillList = ALL_SKILLS.map((s) => `${s.name} (${s.category})`).join(", ");
  const projectList = portfolioData.projects
    .map((p) => {
      const cs = p.caseStudy;
      return `Slug: ${p.slug}
Title: ${p.title}
Category: ${p.category} (${p.year})
Subtitle: ${cs?.subtitle ?? ""}
Role: ${cs?.role ?? ""}
Tools/Stack: ${cs?.tools.join(", ") ?? ""}
Problem: ${cs?.problem ?? ""}
Solutions: ${cs?.solutions.join(" | ") ?? ""}`;
    })
    .join("\n---\n");

  return `Candidate: ${portfolioData.personal.fullName}
Role: UI/UX Designer & Full Stack Developer (Currently at Undergrads Media)
Education: ${portfolioData.education.degree}, ${portfolioData.education.institution}
Skills: ${skillList}
Projects:
${projectList}`;
}

function computeSemanticMatch(jd: string): MatchResponse {
  const jdLower = jd.toLowerCase();
  const jdTokens = new Set(tokenize(jd));

  const matchedSkills: string[] = [];
  for (const skill of ALL_SKILLS) {
    const sName = skill.name.toLowerCase();
    const sParts = sName.replace(/[^a-z0-9\s]/g, " ").split(/\s+/);
    const directHit =
      jdLower.includes(sName) ||
      sParts.some((part) => part.length > 2 && jdTokens.has(part));

    let conceptHit = false;
    if (sName === "tailwind" && jdLower.includes("css")) conceptHit = true;
    if (sName === "next.js" && jdLower.includes("react")) conceptHit = true;
    if (sName === "node.js" && (jdLower.includes("backend") || jdLower.includes("api")))
      conceptHit = true;
    if (sName === "typescript" && jdLower.includes("javascript")) conceptHit = true;
    if (sName === "figma" && (jdLower.includes("ui") || jdLower.includes("ux") || jdLower.includes("design")))
      conceptHit = true;
    if (sName === "gsap" && (jdLower.includes("animation") || jdLower.includes("motion")))
      conceptHit = true;
    if (sName === "leetcode" && (jdLower.includes("dsa") || jdLower.includes("algorithm")))
      conceptHit = true;

    if (directHit || conceptHit) {
      matchedSkills.push(skill.name);
    }
  }

  const projectMatches: ProjectMatch[] = portfolioData.projects.map((p) => {
    const cs = p.caseStudy;
    const projectCorpus = [
      p.title,
      p.category,
      cs?.subtitle ?? "",
      cs?.role ?? "",
      ...(cs?.tools ?? []),
      cs?.problem ?? "",
      cs?.insight ?? "",
      ...(cs?.solutions ?? []),
      ...(cs?.swarajDetails?.techStack ?? []),
      ...(cs?.swarajDetails?.tags ?? []),
    ]
      .join(" ")
      .toLowerCase();

    const matchedKeywords = new Set<string>();
    let rawScore = 0;

    // 1. Direct tool matches
    for (const tool of cs?.tools ?? []) {
      const tLower = tool.toLowerCase();
      if (jdLower.includes(tLower)) {
        rawScore += 16;
        matchedKeywords.add(tool);
      }
    }

    // 2. Concept group overlap between JD and project
    for (const group of CONCEPT_GROUPS) {
      const jdHits = group.terms.filter((t) => jdLower.includes(t));
      const projHits = group.terms.filter((t) => projectCorpus.includes(t));
      if (jdHits.length > 0 && projHits.length > 0) {
        rawScore += Math.min(jdHits.length, 3) * Math.min(projHits.length, 3) * 4;
        matchedKeywords.add(group.label);
      }
    }

    // 3. Direct token overlap (weighted mildly)
    let tokenOverlap = 0;
    for (const tok of jdTokens) {
      if (tok.length > 3 && projectCorpus.includes(tok)) {
        tokenOverlap += 1;
      }
    }
    rawScore += Math.min(tokenOverlap * 2, 18);

    // Normalize nicely into 42–96% range
    const score = Math.min(96, Math.max(42, Math.round(42 + rawScore * 0.9)));
    const kwList = Array.from(matchedKeywords).slice(0, 4);

    let reason = `Strong overlap in ${p.category.toLowerCase()} execution.`;
    if (p.slug === "swaraj-hospital") {
      reason = kwList.length
        ? `Aligns on ${kwList.join(", ")} — live full-stack platform with multi-role Admin/Super Admin CMS and OPD booking.`
        : "Demonstrates end-to-end production full-stack engineering with multi-role dashboards and APIs.";
    } else if (p.slug === "google-classroom-redesign") {
      reason = kwList.length
        ? `Aligns on ${kwList.join(", ")} — research-backed UX redesign improving confidence and task completion.`
        : "Demonstrates deep UX research, usability testing, and user-centered problem solving.";
    } else if (p.slug === "undergrads-media-redesign") {
      reason = kwList.length
        ? `Aligns on ${kwList.join(", ")} — expressive editorial web redesign with structured conversion flows.`
        : "Demonstrates visual direction, brand storytelling, and modern web layout craft.";
    }

    return {
      slug: p.slug,
      score,
      reason,
      matchedKeywords: kwList,
    };
  });

  projectMatches.sort((a, b) => b.score - a.score);
  const topProjectScore = projectMatches[0]?.score ?? 65;
  const skillBonus = Math.min(matchedSkills.length * 1.5, 10);
  const overallScore = Math.min(97, Math.round(topProjectScore * 0.9 + skillBonus));

  const topNames = projectMatches
    .slice(0, 2)
    .map((m) => portfolioData.projects.find((p) => p.slug === m.slug)?.title)
    .filter(Boolean)
    .join(" and ");

  const summary =
    matchedSkills.length > 0
      ? `Strong fit (${overallScore}%) highlighted by ${matchedSkills.slice(0, 5).join(", ")}. Best matching work: ${topNames}.`
      : `Solid overall match (${overallScore}%) combining full-stack development and UI/UX design. Best matching work: ${topNames}.`;

  return {
    overallScore,
    summary,
    matchedSkills: matchedSkills.slice(0, 10),
    projects: projectMatches,
    mode: "semantic-scorer",
  };
}

function parseJsonObject(raw: string): MatchResponse | null {
  try {
    const cleaned = raw.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();
    const parsed = JSON.parse(cleaned) as Partial<MatchResponse>;
    if (
      typeof parsed.overallScore === "number" &&
      typeof parsed.summary === "string" &&
      Array.isArray(parsed.projects)
    ) {
      return {
        overallScore: Math.min(100, Math.max(0, Math.round(parsed.overallScore))),
        summary: parsed.summary,
        matchedSkills: Array.isArray(parsed.matchedSkills)
          ? parsed.matchedSkills.slice(0, 10)
          : [],
        projects: parsed.projects.map((p) => ({
          slug: String(p.slug),
          score: Math.min(100, Math.max(0, Math.round(Number(p.score) || 0))),
          reason: String(p.reason ?? ""),
          matchedKeywords: Array.isArray(p.matchedKeywords)
            ? p.matchedKeywords.slice(0, 4).map(String)
            : [],
        })),
        mode: "gemini",
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { jobDescription?: string };
    const jobDescription = body.jobDescription?.trim() ?? "";

    if (jobDescription.length < 10) {
      return NextResponse.json(
        { error: "Please paste a role description (at least 10 characters)." },
        { status: 400 }
      );
    }

    const profile = buildPortfolioProfile();
    const prompt = `You are a technical recruiter matcher. Given this candidate portfolio and a job description, return STRICT JSON only (no markdown fences) matching this schema:
{
  "overallScore": number (0-100),
  "summary": string (max 2 short sentences),
  "matchedSkills": string[] (only skills from the candidate's Skills list that match the JD),
  "projects": [
    {
      "slug": string (exact slug from portfolio),
      "score": number (0-100),
      "reason": string (1 crisp sentence explaining relevance),
      "matchedKeywords": string[] (up to 4 short tags)
    }
  ]
}
Include ALL 3 projects sorted from highest score to lowest.

Portfolio:
${profile}

Job Description:
${jobDescription.slice(0, 3000)}`;

    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: prompt }] }],
          }),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
        const parsed = parseJsonObject(text);
        if (parsed) {
          return NextResponse.json({ ...parsed, mode: "gemini" });
        }
      }
    }

    const openAiKey = process.env.OPENAI_API_KEY;
    if (openAiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
          response_format: { type: "json_object" },
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const text = data.choices?.[0]?.message?.content ?? "";
        const parsed = parseJsonObject(text);
        if (parsed) {
          return NextResponse.json({ ...parsed, mode: "openai" });
        }
      }
    }

    // Zero-config semantic concept scorer fallback
    const fallback = computeSemanticMatch(jobDescription);
    return NextResponse.json(fallback);
  } catch {
    return NextResponse.json(
      { error: "Unable to analyze job description right now." },
      { status: 500 }
    );
  }
}
