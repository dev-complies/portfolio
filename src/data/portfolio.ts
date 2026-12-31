export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectCaseStudy {
  subtitle: string;
  role: string;
  duration: string;
  tools: string[];
  problem: string;
  insight: string;
  solutions: string[];
  metrics: ProjectMetric[];
  behanceUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
  isPrivateRepo?: boolean;
  heroLogo3D?: string;
  galleryImages?: { src: string; caption: string }[];
  twiceShowcase?: {
    canvasColor: string;
    liveIframeUrl: string;
    macbook1Screens: string[];
    framelessScreen?: string;
    fullBleedScreen?: string;
    macbook2Screen?: string;
    mobileScreens: string[];
  };
  swarajDetails?: {
    tags: string[];
    techStack: string[];
    overview: string;
    problem: string;
    solutionIntro: string;
    interfaces: {
      title: string;
      description?: string;
      items: string[];
    }[];
    roleMatrix: {
      feature: string;
      admin: boolean;
      superAdmin: boolean;
    }[];
    highlights: { value: string; label: string }[];
    details: { label: string; value: string; href?: string }[];
    confidentialityNote: string;
    adminScreens?: { src: string; title: string; role: string }[];
    challengeHeading?: string;
    challengeChips?: string[];
    matrixColumns?: [string, string];
  };
  fullCaseStudyImage?: string;
  fullCaseStudyWidth?: number;
  fullCaseStudyHeight?: number;
  footerBannerImage?: string;
  researchStats?: ProjectMetric[];
  studentQuotes?: { quote: string; author: string }[];
  persona?: {
    name: string;
    details: string;
    quote: string;
    scores: { label: string; value: string }[];
  };
  threeFixes?: { number: string; title: string; before: string; after: string }[];
  reflection?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  year: string;
  src: string;
  hoverSrc?: string;
  color: string;
  href: string;
  caseStudy?: ProjectCaseStudy;
}

export interface TechIconItem {
  name: string;
  category: string;
  tileColor: string;
  darkTile?: boolean;
  accent: string;
  iconKey:
    | "html"
    | "css"
    | "typescript"
    | "python"
    | "streamlit"
    | "numpy"
    | "react"
    | "nextjs"
    | "nodejs"
    | "tailwind"
    | "figma"
    | "gsap"
    | "photoshop"
    | "firefly"
    | "docker"
    | "leetcode"
    | "antigravity"
    | "claude"
    | "codex";
}

export interface SocialLink {
  name: string;
  href: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar?: string;
  date?: string;
  source?: string;
}

export interface ExperienceMilestone {
  period: string;
  role: string;
  company: string;
  description: string;
  isCurrent?: boolean;
}

export const portfolioData = {
  personal: {
    firstName: "Dev",
    lastName: "Maheshwari",
    fullName: "Dev Maheshwari",
    copyrightName: "Dev",
    roleLines: ["UI/UX Designer &", "Full Stack Developer"],
    currentRole: "UI/UX Designer & Full Stack Developer",
    currentCompany: "Undergrads Media",
    currentPeriod: "Present",
    currentSummary:
      "Architecting scalable web applications, interactive interfaces, and end-to-end product experiences.",
    locationTop: "Located in",
    locationBottom: "Noida, India",
    timeZone: "Asia/Kolkata",
    timeZoneLabel: "IST",
    email: "designer.who.codes.1@gmail.com",
    phone: "+91 6397250196",
    resumeUrl: "/resume",
    heroImage: "/images/hero-cutout.png",
    aboutPhrase:
      "Crafting expressive digital products where thoughtful design meets solid engineering. Building at the intersection of motion, aesthetics, and full-stack performance.",
    aboutSubtext:
      "Currently working as a UI/UX Designer & Full Stack Developer at Undergrads Media — combining user experience craft, interactive motion, and scalable backend systems.",
    editionYear: "2026 © Edition",
  },

  education: {
    degree: "B.Tech in Electronics & Computer Engineering (ECM)",
    institution: "Jaypee Institute of Information Technology (JIIT), Noida",
    period: "2nd Year · Expected 2029",
  },

  experienceTimeline: [
    {
      period: "Present",
      role: "UI/UX Designer & Full Stack Developer",
      company: "Undergrads Media",
      description:
        "Leading end-to-end UX flows, interactive front-end motion, and scalable full-stack architecture across web products.",
      isCurrent: true,
    },
    {
      period: "June 2026",
      role: "UI Designer & Developer",
      company: "Undergrads Media",
      description:
        "Joined Undergrads Media crafting responsive user interfaces, design systems, and engaging front-end experiences.",
      isCurrent: false,
    },
  ] satisfies ExperienceMilestone[],

  preloaderWords: [
    "नमस्ते",
    "Hello",
    "Bonjour",
    "Ciao",
    "Olà",
    "やあ",
    "Hallå",
    "Hallo",
  ],

  navItems: [
    { title: "Work", href: "#work" },
    { title: "About", href: "#about" },
    { title: "Testimonials", href: "#testimonials" },
    { title: "Contact", href: "#contact" },
  ],

  projects: [
    {
      slug: "swaraj-hospital",
      title: "Swaraj Hospital",
      category: "Full Stack & Multi-Role CMS",
      year: "2026",
      src: "/images/project-swaraj-cover.png",
      hoverSrc: "/images/swaraj-hero.png",
      color: "#0E1628",
      href: "https://www.swarajhospital.in/",
      caseStudy: {
        subtitle:
          "Built a full-stack healthcare platform for Swaraj Hospital with online OPD booking, multi-role administrative dashboards, doctor management, patient callback tracking, recruitment management and an integrated content management system.",
        role: "Full Stack Developer · Undergrads Media",
        duration: "Healthcare Management & Appointment Booking Platform",
        tools: [
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Node.js",
          "Express",
          "Prisma",
          "PostgreSQL",
          "Twilio OTP",
          "Razorpay",
        ],
        problem:
          "Managing patient appointments, callback requests, doctor information and website content through disconnected workflows can create operational inefficiencies. The challenge was to provide patients with a simple booking experience while giving hospital staff dedicated tools to manage their daily responsibilities.",
        insight:
          "Built a centralized platform with three interconnected interfaces—Patient Portal, Admin Dashboard, and Super Admin Dashboard—each tailored to a specific user role and its operational requirements.",
        solutions: [
          "Patient Portal: Online OPD booking, doctor discovery, medical specialties, appointment history, callback requests, blogs & careers.",
          "Admin Dashboard: OPD booking management, callback leads management, and doctor directory management.",
          "Super Admin Dashboard: Centralized oversight with Overview dashboard, Careers & Job Roles, and Blog CMS.",
        ],
        metrics: [
          { value: "3", label: "Dedicated User Interfaces" },
          { value: "2", label: "Admin Access Levels" },
          { value: "6", label: "Administrative Modules" },
          { value: "Live", label: "Commercial Deployment" },
        ],
        liveUrl: "https://www.swarajhospital.in/",
        isPrivateRepo: true,
        heroLogo3D: "/images/swaraj-logo.png",
        swarajDetails: {
          tags: [
            "Full Stack Development",
            "Healthcare",
            "Multi-Role Dashboard",
            "CMS",
            "Live",
          ],
          techStack: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "Express",
            "Prisma",
            "PostgreSQL",
            "Twilio OTP",
            "Razorpay",
          ],
          overview:
            "Developed a full-stack healthcare platform for Swaraj Hospital that connects patient-facing services with internal administrative operations. The platform features three dedicated interfaces for patients, administrators and super administrators, bringing appointment management, doctor directories, patient enquiries, recruitment and content management into a unified digital ecosystem.",
          problem:
            "Managing patient appointments, callback requests, doctor information and website content through disconnected workflows can create operational inefficiencies. The challenge was to provide patients with a simple booking experience while giving hospital staff dedicated tools to manage their daily responsibilities.",
          solutionIntro:
            "Built a centralized platform with three interconnected interfaces, each tailored to a specific user role and its operational requirements.",
          interfaces: [
            {
              title: "Patient Portal",
              items: [
                "Online OPD appointment booking",
                "Doctor discovery and profiles",
                "Medical specialty exploration",
                "Appointment history",
                "Callback requests",
                "Healthcare blogs and articles",
                "Career opportunities",
              ],
            },
            {
              title: "Admin Dashboard",
              description:
                "Designed for hospital staff to manage daily patient-related operations.",
              items: [
                "OPD booking management",
                "Callback leads management",
                "Doctor directory management",
              ],
            },
            {
              title: "Super Admin Dashboard",
              description:
                "Designed for centralized operational oversight and website management.",
              items: [
                "Overview dashboard",
                "OPD booking management",
                "Callback leads management",
                "Doctor directory management",
                "Careers and job roles management",
                "Blog content management system (CMS)",
              ],
            },
          ],
          roleMatrix: [
            { feature: "Overview Dashboard", admin: false, superAdmin: true },
            { feature: "OPD Bookings", admin: true, superAdmin: true },
            { feature: "Callback Leads", admin: true, superAdmin: true },
            { feature: "Doctor Directory", admin: true, superAdmin: true },
            { feature: "Careers & Job Roles", admin: false, superAdmin: true },
            { feature: "Blog CMS", admin: false, superAdmin: true },
          ],
          highlights: [
            { value: "3", label: "Dedicated User Interfaces" },
            { value: "2", label: "Administrative Access Levels" },
            { value: "6", label: "Administrative Modules" },
            { value: "1", label: "Integrated CMS" },
            { value: "Live", label: "Commercial Deployment" },
          ],
          details: [
            { label: "Client", value: "Swaraj Hospital" },
            { label: "Agency", value: "Undergrads Media" },
            { label: "Industry", value: "Healthcare" },
            { label: "Role", value: "Full Stack Developer" },
            { label: "Project Type", value: "Commercial Web Application" },
            { label: "Status", value: "Live" },
            { label: "Source Code", value: "Private" },
            {
              label: "Website",
              value: "swarajhospital.in",
              href: "https://www.swarajhospital.in/",
            },
          ],
          confidentialityNote:
            "Source code is private to maintain client confidentiality.",
          adminScreens: [
            {
              src: "/images/swaraj-admin-overview.png",
              title: "Superadmin Operations Overview",
              role: "Super Admin",
            },
            {
              src: "/images/swaraj-admin-opd.png",
              title: "OPD Appointments & Razorpay Status",
              role: "Admin & Super Admin",
            },
            {
              src: "/images/swaraj-admin-leads.png",
              title: "Callback Leads Management",
              role: "Admin & Super Admin",
            },
            {
              src: "/images/swaraj-admin-doctors.png",
              title: "Doctor Directory & Schedules",
              role: "Admin & Super Admin",
            },
            {
              src: "/images/swaraj-admin-careers.png",
              title: "Careers & Job Openings CMS",
              role: "Super Admin",
            },
          ],
        },
        twiceShowcase: {
          canvasColor: "#C0CAC9",
          liveIframeUrl: "https://www.swarajhospital.in/",
          macbook1Screens: [
            "/images/swaraj-hero.png",
            "/images/swaraj-specialties.png",
            "/images/swaraj-doctors.png",
            "/images/swaraj-comparison.png",
            "/images/swaraj-diagnostics.png",
          ],
          mobileScreens: [
            "/images/swaraj-mobile-hero.png",
            "/images/swaraj-mobile-doctors.png",
            "/images/swaraj-mobile-doctors.png",
          ],
        },
      },
    },
    {
      slug: "krighub",
      title: "KrigHub",
      category: "Full Stack SaaS & Creator Platform",
      year: "2026",
      src: "/images/project-krighub-cover.png",
      color: "#171717",
      href: "https://krighub.vercel.app/",
      caseStudy: {
        subtitle:
          "Built a full-stack creator identity and business platform (PWA) where filmmakers, photographers, designers, and editors showcase portfolios, discover local talent, manage cloud media, calculate pricing, and generate shareable client quotations.",
        role: "Full Stack Developer · Undergrads Media",
        duration: "Creator Marketplace, Cloud Storage & Quotation SaaS",
        tools: [
          "Next.js",
          "TypeScript",
          "Tailwind CSS",
          "Prisma",
          "PostgreSQL",
          "Backblaze B2 / S3",
          "JWT & Google Auth",
          "Nodemailer OTP",
          "PWA",
        ],
        problem:
          "Independent creative professionals juggle scattered tools—Instagram or Drive links for portfolios, spreadsheets for pricing, PDF templates for quotes, and ad-hoc DMs for client discovery. KrigHub brings identity, discovery, cloud storage, and billing into one installable web app.",
        insight:
          "Unifying three tailored experiences—a public discovery marketplace & creator portfolio engine, a creator workspace dashboard, and an internal admin console—lets creators move from getting discovered to sending a shareable quote in minutes.",
        solutions: [
          "Public Marketplace & Portfolios: Searchable creator directory with GPS area/city autocomplete, 3 portfolio templates (Editorial Minimal, Cinematic Dark, Modern Grid), reels carousel, and view analytics.",
          "Creator Workspace Dashboard: Full project & media management, Backblaze B2 S3 cloud storage with edge-cached viewing, service pricing calculator, and save/share quotation builder with print-ready links.",
          "Auth, Admin & PWA: Email OTP + Google OAuth authentication, Razorpay subscription/storage-addon schema, Undergrads/Admin moderation dashboard, and installable Progressive Web App support.",
        ],
        metrics: [
          { value: "3", label: "Platform Experiences" },
          { value: "3", label: "Portfolio Templates" },
          { value: "PWA", label: "Installable Web App" },
          { value: "Live", label: "Production Deployment" },
        ],
        liveUrl: "https://krighub.vercel.app/",
        isPrivateRepo: true,
        heroLogo3D: "/images/krighub-logo.png",
        swarajDetails: {
          tags: [
            "Full Stack SaaS",
            "Creator Economy",
            "Progressive Web App",
            "Cloud Storage (S3)",
            "Quotation Builder",
          ],
          techStack: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "Prisma ORM",
            "PostgreSQL",
            "Backblaze B2 / AWS S3",
            "Edge CDN Caching",
            "JWT (jose) & bcrypt",
            "Nodemailer OTP",
            "Google OAuth",
            "QRCode",
            "Zod",
            "PWA (Service Worker)",
          ],
          overview:
            "KrigHub is a flagship full-stack creative career platform and marketplace built under Undergrads Media with Next.js 16, Prisma, PostgreSQL, and S3-compatible Backblaze B2 storage. Creators get customizable public portfolios, GPS-powered local discovery, cloud asset vaults, a project pricing calculator, and shareable client quotations—packaged as an installable Progressive Web App.",
          problem:
            "Creative freelancers routinely stitch together fragmented tools to run their business: separate portfolio sites, Google Drive folders, manual pricing sheets, and static PDF quotes. The challenge was designing one cohesive, fast, privacy-aware platform covering both discovery and daily client operations.",
          solutionIntro:
            "Architected around three connected experiences sharing a single PostgreSQL + Prisma backend and S3-compatible media pipeline.",
          challengeHeading: "Unifying Scattered Creator Workflows",
          challengeChips: [
            "Creator Portfolios",
            "Cloud Storage",
            "Quotation Builder",
          ],
          matrixColumns: ["Creator", "Admin"],
          interfaces: [
            {
              title: "Marketplace & Portfolio",
              description:
                "Public discovery engine and customizable portfolio pages designed to help clients find and book local creators.",
              items: [
                "Searchable creator directory with GPS area & city matching",
                "3 portfolio templates: Editorial, Cinematic Dark & Modern Grid",
                "Interactive reels carousel & project galleries",
                "Privacy toggles for public email & phone visibility",
                "Shareable print-ready quotation view (/quote/[token])",
                "Installable Progressive Web App with offline shell",
              ],
            },
            {
              title: "Creator Dashboard",
              description:
                "Day-to-day operating system for managing portfolios, cloud files, pricing, and client quotes.",
              items: [
                "Projects, videos & testimonials management",
                "Backblaze B2 S3 cloud vault with quota tracking",
                "Edge-cached media viewing (saves B2 bandwidth)",
                "Project pricing calculator with profit margins",
                "Quotation builder with save, new & share links",
                "Profile analytics, billing & storage add-ons",
              ],
            },
            {
              title: "Admin Console",
              description:
                "Internal operations panel for managing creators, moderation, and platform oversight.",
              items: [
                "Protected admin & Undergrads login flow",
                "Creator directory & profile oversight",
                "Subscription & storage plan schema (Razorpay-ready)",
                "Activity logs & analytics tracking",
                "Centralized moderation & platform controls",
                "Server-side Zod validation & JWT sessions",
              ],
            },
          ],
          roleMatrix: [
            { feature: "Public Portfolio & Reels", admin: true, superAdmin: true },
            { feature: "Backblaze B2 Cloud Vault", admin: true, superAdmin: true },
            { feature: "Pricing Calculator", admin: true, superAdmin: true },
            { feature: "Saved & Shareable Quotes", admin: true, superAdmin: true },
            { feature: "GPS Location Discovery", admin: true, superAdmin: true },
            { feature: "Admin Oversight Console", admin: false, superAdmin: true },
            { feature: "Platform Moderation", admin: false, superAdmin: true },
          ],
          highlights: [
            { value: "3", label: "Platform Experiences" },
            { value: "3", label: "Portfolio Templates" },
            { value: "25+", label: "API Route Handlers" },
            { value: "B2", label: "Edge-Cached S3 Storage" },
            { value: "PWA", label: "Installable Web App" },
          ],
          details: [
            { label: "Product", value: "KrigHub" },
            { label: "Parent Company", value: "Undergrads Media" },
            { label: "Industry", value: "Creator Economy / SaaS" },
            { label: "Role", value: "Full Stack Developer" },
            { label: "Project Type", value: "Full-Stack Web App & PWA" },
            { label: "Database", value: "PostgreSQL + Prisma" },
            { label: "Status", value: "Live" },
            { label: "Source Code", value: "Private" },
            {
              label: "Website",
              value: "krighub.vercel.app",
              href: "https://krighub.vercel.app/",
            },
          ],
          confidentialityNote:
            "Source code is private to protect active product infrastructure.",
        },
        twiceShowcase: {
          canvasColor: "#EAE6DF",
          liveIframeUrl: "https://krighub.vercel.app/",
          macbook1Screens: [],
          mobileScreens: [],
        },
      },
    },
    {
      slug: "google-classroom-redesign",
      title: "Google Classroom Redesign",
      category: "UI/UX Case Study & Research",
      year: "2026",
      src: "/images/project-classroom-cover.jpg",
      color: "#F3F2EE",
      href: "https://www.behance.net/gallery/251473569/Fixing-the-Classroom-Anxiety-Loop?platform=direct",
      caseStudy: {
        subtitle:
          "Fixing the Classroom Anxiety Loop — Redesigning Google Classroom's 11:57 PM submission flow from a silent black box into a deterministic, trust-first experience.",
        role: "UX Researcher & Product Designer (Solo)",
        duration: "4 Weeks • Mobile (iOS & Android)",
        tools: ["Figma", "Photoshop", "Illustrator", "Notion"],
        problem:
          "Students submitting minutes before deadlines face silent upload stalls, ambiguous 'Submitting...' spinners, and lost confidence — with 82% of interviewed students having submitted twice by accident and 1,600+ Play Store users upvoting the same upload complaint.",
        insight:
          "Classroom shows status, but not safety. This isn't a submission UI — it's a trust UI. Every screen had one job: reassure the student that their work is safe, even on unstable networks.",
        solutions: [
          "Submission Heartbeat: Replaced indeterminate spinners with live progress bars, file size visibility, and a prominent green 'Turned in to your teacher' confirmation card with timestamp.",
          "Actionable Network Recovery: Added an inline amber slow-connection reassurance banner ('Your work is safe and saving') and explicit offline recovery with one-tap Retry.",
          "Reversible Unsubmit & Sync Transparency: Replaced low-visibility snackbars with clear 'Submission withdrawn' confirmation, scanner crash recovery ('Resume'), and 3-step sync states.",
        ],
        metrics: [
          { value: "100%", label: "Task Completion" },
          { value: "92%", label: "More Confident" },
          { value: "4.6 / 5", label: "Satisfaction (up from 2/5)" },
          { value: "80%", label: "Reduced Anxiety" },
        ],
        behanceUrl:
          "https://www.behance.net/gallery/251473569/Fixing-the-Classroom-Anxiety-Loop?platform=direct",
        fullCaseStudyImage: "/images/google-classroom-case-study.webp",
        footerBannerImage: "/images/google-classroom-footer-banner.webp",
        researchStats: [
          { value: "7", label: "Students Interviewed" },
          { value: "48", label: "App Store Reviews" },
          { value: "82%", label: "Submitted Twice" },
          { value: "1,600+", label: "Upvoted Upload Bug" },
        ],
        studentQuotes: [
          {
            quote:
              "I always screenshot the confirmation. It's the only way I trust it saved.",
            author: "Priya, 10th Grade",
          },
          {
            quote:
              "One time I unsubmitted to fix a typo and my file was just... gone.",
            author: "Marcus, College Freshman",
          },
          {
            quote:
              "It says 'slow connection' but doesn't tell me if my work is safe. So I just wait and pray.",
            author: "Zoya, 12th Grade",
          },
        ],
        persona: {
          name: "Aanya Sharma",
          details: "19 • B.Tech CS, Year 2 (Pune University) • Android, Laptop & Tablet",
          quote: "I just need to know it went through — I shouldn't have to guess.",
          scores: [
            { label: "Motivation", value: "5 / 5" },
            { label: "Frustration", value: "4 / 5" },
            { label: "App Confidence", value: "2 / 5" },
          ],
        },
        threeFixes: [
          {
            number: "4.1",
            title: "Give the submission a heartbeat",
            before: "Tiny indeterminate bar with disabled Turn in button and weak status text.",
            after: "Live progress bar inside the attachment card, MB count, and a prominent green 'Turned in to your teacher' card with timestamp.",
          },
          {
            number: "4.2",
            title: "Turn network warnings into next steps",
            before: "Silent upload stalls or generic 'Something went wrong' snackbar.",
            after: "Inline amber slow-connection banner ('Your work is safe and saving') and offline recovery card with one-tap Try again.",
          },
          {
            number: "4.3",
            title: "Make unsubmit reversible in the head",
            before: "Dark low-consequence snackbar that made 5/7 students panic about losing files.",
            after: "Explicit green 'Submission withdrawn' pill while keeping all attachments intact and restoring Turn in.",
          },
        ],
        reflection:
          "Designing as a user tempted me to add extra settings and toggles, but interviewing other students proved people wanted fewer decisions, not more. This isn't a submission UI — it's a trust UI.",
      },
    },
    {
      slug: "undergrads-media-redesign",
      title: "Undergrads Media Redesign",
      category: "UI/UX & Web Design",
      year: "2026",
      src: "/images/project-undergrads-cover.png",
      color: "#171312",
      href: "https://www.behance.net/gallery/258078641/Undergrads-Media-Website-Redesign-UIUX-Case-Study?platform=direct",
      caseStudy: {
        subtitle:
          "Digital Re/Imagined — Transforming Undergrads Media's online presence into an expressive, conversion-focused editorial experience.",
        role: "UI/UX Designer & Developer",
        duration: "Web & Brand System",
        tools: ["Figma", "Photoshop", "Canva"],
        problem:
          "Undergrads Media's legacy presence didn't reflect their multi-disciplinary scale—spanning film production, enterprise tech, ERP, and marketing. Reaching out proactively, I earned full ownership to modernize their digital experience without losing their core brand heritage.",
        insight:
          "Clarity isn't the opposite of creativity—it gives the visual story purpose. Structuring the site as a 5-step funnel (Introduce → Establish → Explain → Prove → Convert) turned agency storytelling into measurable client trust.",
        solutions: [
          "Editorial Art Direction: Paired Fraunces, Sora, and Inter on a light dotted-grid canvas with Charcoal (#171312), Signal (#FC6E3D), and Heritage (#ECC05C) accents.",
          "Story as an Interface: Replaced static About copy with a dark, chaptered Studio Evolution timeline (2014 — Today) and a live UG capabilities widget.",
          "Capabilities & Enterprise Proof: Designed modular Brand Identity, Content Calendar, and Enterprise Digital Transformation showcases backed by real client case cards.",
        ],
        metrics: [
          { value: "50+", label: "Projects Delivered" },
          { value: "90%+", label: "Client Retention" },
          { value: "80+", label: "Products Shipped" },
          { value: "5-Step", label: "UX Funnel" },
        ],
        behanceUrl:
          "https://www.behance.net/gallery/258078641/Undergrads-Media-Website-Redesign-UIUX-Case-Study?platform=direct",
        fullCaseStudyImage: "/images/undergrads-case-study.png",
        fullCaseStudyWidth: 1440,
        fullCaseStudyHeight: 21600,
      },
    },
  ] satisfies ProjectItem[],

  testimonials: [
    {
      quote:
        "Dev took full ownership of our website—turning our vision into a standout digital product in just a month. Curious, empathetic, and relentlessly iterative, he's a true asset to Undergrads Media.",
      author: "Rrituraj Bohidar",
      role: "Marketing & Operations",
      company: "Undergrads Media",
      avatar: "/images/rrituraj.jpg",
    },
  ] satisfies TestimonialItem[],

  techRow1: [
    {
      name: "HTML",
      category: "Markup",
      tileColor: "#f0e3df",
      accent: "#E34F26",
      iconKey: "html",
    },
    {
      name: "CSS",
      category: "Styling",
      tileColor: "#dfe7f0",
      accent: "#1572B6",
      iconKey: "css",
    },
    {
      name: "TypeScript",
      category: "Language",
      tileColor: "#e3e8ef",
      accent: "#3178C6",
      iconKey: "typescript",
    },
    {
      name: "Python",
      category: "Language",
      tileColor: "#e2e8ef",
      accent: "#3776AB",
      iconKey: "python",
    },
    {
      name: "Streamlit",
      category: "Data Apps",
      tileColor: "#f2e3e3",
      accent: "#FF4B4B",
      iconKey: "streamlit",
    },
    {
      name: "NumPy",
      category: "Data Science",
      tileColor: "#dee8f0",
      accent: "#4DABCF",
      iconKey: "numpy",
    },
    {
      name: "React",
      category: "Library",
      tileColor: "#dce6eb",
      accent: "#00B4D8",
      iconKey: "react",
    },
    {
      name: "Next.js",
      category: "Framework",
      tileColor: "#1c1d20",
      darkTile: true,
      accent: "#ffffff",
      iconKey: "nextjs",
    },
    {
      name: "Node.js",
      category: "Runtime",
      tileColor: "#dfe8e1",
      accent: "#339933",
      iconKey: "nodejs",
    },
    {
      name: "Tailwind",
      category: "Styling",
      tileColor: "#dce9f0",
      accent: "#38BDF8",
      iconKey: "tailwind",
    },
  ] satisfies TechIconItem[],

  techRow2: [
    {
      name: "Figma",
      category: "UI / UX Design",
      tileColor: "#eae4e2",
      accent: "#F24E1E",
      iconKey: "figma",
    },
    {
      name: "GSAP",
      category: "Motion",
      tileColor: "#e2e8dc",
      accent: "#6BBF00",
      iconKey: "gsap",
    },
    {
      name: "Photoshop",
      category: "Design Tool",
      tileColor: "#dce3ec",
      accent: "#31A8FF",
      iconKey: "photoshop",
    },
    {
      name: "Firefly",
      category: "Generative AI",
      tileColor: "#ebe2ec",
      accent: "#FF4D00",
      iconKey: "firefly",
    },
    {
      name: "Docker",
      category: "DevOps & Tools",
      tileColor: "#dde4ec",
      accent: "#2496ED",
      iconKey: "docker",
    },
    {
      name: "LeetCode",
      category: "DSA",
      tileColor: "#ece7df",
      accent: "#FFA116",
      iconKey: "leetcode",
    },
    {
      name: "Antigravity",
      category: "AI IDE",
      tileColor: "#e2e6f0",
      accent: "#4285F4",
      iconKey: "antigravity",
    },
    {
      name: "Claude",
      category: "AI Assistant",
      tileColor: "#f0e5df",
      accent: "#D97757",
      iconKey: "claude",
    },
    {
      name: "Codex",
      category: "AI Coding",
      tileColor: "#e0e7e5",
      accent: "#10A37F",
      iconKey: "codex",
    },
  ] satisfies TechIconItem[],

  socials: [
    { name: "GitHub", href: "https://github.com/dev-complies" },
    { name: "LinkedIn", href: "https://www.linkedin.com/in/dev-maheshwari-/" },
    { name: "Behance", href: "https://www.behance.net/devmaheshwari7" },
  ] satisfies SocialLink[],
};
