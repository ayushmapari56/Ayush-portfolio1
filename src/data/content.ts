export type ServiceSlug =
  | "web-development"
  | "app-development"
  | "ui-ux-design"
  | "graphic-design"
  | "photography";

export interface NavItem {
  id: string;
  label: string;
  type: "section" | "service";
  target: string;
}

export interface AbilitySkillGroup {
  category: string;
  items: string[];
}

export interface ProjectCard {
  id: string;
  title: string;
  categoryTag: string;
  description: string;
  tags: string[];
  caption: string;
  accentColor: string;
  iconBg: string;
  iconLabel: string;
  mockupType: "iphone" | "browser" | "canvas" | "gallery";
  mockupScreen: {
    header: string;
    subtitle: string;
    metric?: string;
    badge?: string;
    gradient: string;
    previewLines: string[];
  };
}

export interface ServiceDoor {
  slug: ServiceSlug;
  title: string;
  shortLabel: string;
  description: string;
  doorColor: string;
  doorTrimColor: string;
  doorHighlight: string;
  glowColor: string;
  stickyNoteBg: string;
  stickyNoteText: string;
  bullets: string[];
  projects: ProjectCard[];
  showInDoorsSection: boolean;
}

export interface StoryEntry {
  id: string;
  year: string;
  dateRange: string;
  role: string;
  company: string;
  location: string;
  bullets: string[];
}

export const SITE_CONTENT = {
  person: {
    name: "Ayush Mapari",
    email: "ayushmapari970@gmail.com",
    linkedin: "https://linkedin.com/in/ayush-mapari-6ba975320",
    github: "https://github.com/ayushmapari56",
    photoSrc: "/images/ayush-portrait.png",
    photoAlt: "Portrait of Ayush Mapari",
    degree: "B.Tech in Artificial Intelligence (CGPA: 9.0 / 10.0)",
    locationLabel: "NAGPUR, INDIA · REMOTE-FIRST",
    availabilityLabel: "AVAILABLE FOR INTERNSHIPS & FREELANCE",
    roleBadge: "AI Engineer & Automation Founder",
    copyrightYear: "2026",
  },
  navItems: [
    { id: "home", label: "Home", type: "section", target: "hero" },
    {
      id: "web-development",
      label: "Web Development",
      type: "service",
      target: "web-development",
    },
    {
      id: "app-development",
      label: "App Development",
      type: "service",
      target: "app-development",
    },
    {
      id: "ui-ux-design",
      label: "UI/UX Design",
      type: "service",
      target: "ui-ux-design",
    },
    {
      id: "graphic-design",
      label: "Graphic Design",
      type: "service",
      target: "graphic-design",
    },
    { id: "my-story", label: "My story", type: "section", target: "my-story" },
    { id: "contact", label: "Contact", type: "section", target: "contact" },
  ] as NavItem[],
  hero: {
    roles: [
      "AI Engineer",
      "RAG & LLM Builder",
      "Agentic AI Developer",
      "FastAPI Backend Dev",
      "Co-Founder @ VOSTECH",
    ],
    primaryCta: "Start a project",
    secondaryCta: "See my work",
    abilityCardTag: "My ability card",
    abilityCardTitle: "Technical Stack & Skills",
    abilityCardSubtitle:
      "Pre-final year B.Tech AI student (9.0 CGPA) building RAG systems, FastAPI backends & agentic workflows.",
    abilitySkills: [
      {
        category: "GenAI & RAG",
        items: [
          "LLMs",
          "RAG",
          "Hybrid Search (BM25 + Dense, RRF)",
          "AI Agents",
          "Agentic AI",
          "MCP",
          "Prompt Engineering",
          "RAG Evaluation",
          "Gemini API",
        ],
      },
      {
        category: "Vector Search & ML",
        items: [
          "ChromaDB",
          "FAISS",
          "Sentence Transformers",
          "Embeddings",
          "PyTorch",
          "Deep Learning",
          "ViT",
        ],
      },
      {
        category: "Backend, Languages & DevOps",
        items: [
          "Python",
          "Java",
          "FastAPI",
          "REST APIs",
          "JWT Auth",
          "Django",
          "React",
          "Docker",
          "Pytest",
          "CI/CD (Harness)",
          "n8n",
        ],
      },
    ] as AbilitySkillGroup[],
  },
  doorsSection: {
    headline: "Magic happens behind the doors",
    sublabel: "HOVER TO PEEK · CLICK TO ENTER",
  },
  services: [
    {
      slug: "web-development",
      title: "Web Development",
      shortLabel: "Web Dev",
      description:
        "Full-stack AI web applications, FastAPI + React architectures, and production-hardened RAG platforms.",
      doorColor: "#1d5fa7",
      doorTrimColor: "#134278",
      doorHighlight: "#3a84d6",
      glowColor: "rgba(58, 132, 214, 0.35)",
      stickyNoteBg: "#fde68a",
      stickyNoteText: "#1e293b",
      showInDoorsSection: true,
      bullets: [
        "FastAPI & Django REST backends with JWT auth",
        "React & Next.js interactive AI frontends",
        "Hybrid RAG pipelines (BM25 + ChromaDB / FAISS)",
        "Dockerized deployments & Harness CI/CD",
        "Automated Pytest evaluation suites",
      ],
      projects: [
        {
          id: "web-1",
          title: "AI Enterprise Knowledge Agent",
          categoryTag: "FULL-STACK RAG · FASTAPI + REACT",
          description:
            "Full-stack RAG assistant answering questions over company SOPs and technical docs with page-level citations, role-based JWT auth, and an evidence gate that refuses unsupported queries.",
          tags: ["FastAPI", "ChromaDB", "Gemini API", "Docker"],
          caption: "Validated with 10-case Pytest golden suite in Harness CI/CD",
          accentColor: "#3a84d6",
          iconBg: "linear-gradient(135deg, #1d5fa7, #3a84d6)",
          iconLabel: "KA",
          mockupType: "browser",
          mockupScreen: {
            header: "Enterprise Knowledge Agent",
            subtitle: "Hybrid Search (BM25 + Dense RRF)",
            metric: "10/10 Golden Eval",
            badge: "2026 – PRESENT",
            gradient: "linear-gradient(145deg, #0c1f38 0%, #163d6b 60%, #1e5799 100%)",
            previewLines: [
              "Admin PDF/Markdown upload with page metadata",
              "Role-based JWT authentication & citations",
              "Evidence gate refuses unsupported answers",
            ],
          },
        },
        {
          id: "web-2",
          title: "TriNetra — Satellite Image Retrieval",
          categoryTag: "ISRO HACKATHON 2026 · MULTIMODAL AI",
          description:
            "Cross-modal satellite imagery search engine across SAR, optical, multispectral, and hyperspectral sensors using RemoteCLIP (ViT) embeddings and FAISS similarity search on SEN12MS.",
          tags: ["RemoteCLIP (ViT)", "FAISS", "Python", "Backend & AI"],
          caption: "ISRO Bharatiya Antariksh Hackathon 2026 · 4-member team",
          accentColor: "#60a5fa",
          iconBg: "linear-gradient(135deg, #0f172a, #2563eb)",
          iconLabel: "TN",
          mockupType: "browser",
          mockupScreen: {
            header: "TriNetra Retrieval",
            subtitle: "SAR · Optical · Multispectral · Hyperspectral",
            metric: "FAISS + ViT",
            badge: "ISRO 2026",
            gradient: "linear-gradient(145deg, #0f172a 0%, #1e3a5f 60%, #2563eb 100%)",
            previewLines: [
              "RemoteCLIP (ViT) cross-modal embeddings",
              "Sub-second FAISS similarity search on SEN12MS",
              "Owned backend & AI pipeline architecture",
            ],
          },
        },
      ],
    },
    {
      slug: "ui-ux-design",
      title: "UI/UX Design",
      shortLabel: "UI/UX",
      description:
        "Human-centered interfaces for AI agents, citation-backed chat experiences, and clear operational dashboards.",
      doorColor: "#141821",
      doorTrimColor: "#0a0d12",
      doorHighlight: "#2c3446",
      glowColor: "rgba(148, 163, 184, 0.25)",
      stickyNoteBg: "#fef08a",
      stickyNoteText: "#18181b",
      showInDoorsSection: true,
      bullets: [
        "Citation-first AI chat & evidence UX",
        "Role-based admin & knowledge upload flows",
        "Financial alert & shortfall visualization",
        "Responsive multi-theme interface systems",
        "Interactive prototyping & usability clarity",
      ],
      projects: [
        {
          id: "ux-1",
          title: "Citation & Evidence Gate UX",
          categoryTag: "AI INTERFACE · KNOWLEDGE AGENT",
          description:
            "Designed transparent answer verification UI showing exact SOP page citations and graceful refusal states when retrieved evidence is insufficient.",
          tags: ["AI UX", "Citations", "React"],
          caption: "Part of AI Enterprise Knowledge Agent",
          accentColor: "#94a3b8",
          iconBg: "linear-gradient(135deg, #1e293b, #475569)",
          iconLabel: "EG",
          mockupType: "browser",
          mockupScreen: {
            header: "Verified Citation Panel",
            subtitle: "Page-level SOP traceability",
            metric: "Zero Hallucination UI",
            badge: "AI UX",
            gradient: "linear-gradient(145deg, #0f172a 0%, #1e293b 65%, #334155 100%)",
            previewLines: [
              "Inline page-number citation pills",
              "Clear confidence & refusal messaging",
              "Admin document ingestion status",
            ],
          },
        },
        {
          id: "ux-2",
          title: "VOSTECH Client Automation Portal",
          categoryTag: "AGENCY WORKFLOW · N8N",
          description:
            "Streamlined onboarding and automation-monitoring interface for SMEs and enterprises running custom n8n business workflows.",
          tags: ["Workflow UX", "n8n", "Dashboards"],
          caption: "Built for VOSTECH clients",
          accentColor: "#cbd5e1",
          iconBg: "linear-gradient(135deg, #090d16, #334155)",
          iconLabel: "VS",
          mockupType: "browser",
          mockupScreen: {
            header: "VOSTECH Portal",
            subtitle: "SME & Enterprise n8n Automation",
            metric: "24/7 Workflows",
            badge: "VOSTECH",
            gradient: "linear-gradient(145deg, #090d16 0%, #182235 65%, #2b3a55 100%)",
            previewLines: [
              "Real-time webhook & trigger health",
              "Automated lead & ops routing",
              "Clean client handoff documentation",
            ],
          },
        },
      ],
    },
    {
      slug: "app-development",
      title: "App Development",
      shortLabel: "App Dev",
      description:
        "Agentic AI applications, intelligent cash-flow monitors, and automated Python + n8n workflow systems.",
      doorColor: "#5e7d6c",
      doorTrimColor: "#40584b",
      doorHighlight: "#7da18e",
      glowColor: "rgba(125, 161, 142, 0.35)",
      stickyNoteBg: "#fde047",
      stickyNoteText: "#1c1917",
      showInDoorsSection: true,
      bullets: [
        "Agentic AI & LLM workflow design",
        "Predictive personal & SME finance apps",
        "n8n business process automation",
        "Python & FastAPI service integration",
        "Automated testing & reliability",
      ],
      projects: [
        {
          id: "app-1",
          title: "AI Cash Flow Agent",
          categoryTag: "PYTHON · AI WORKFLOWS",
          description:
            "Intelligent financial assistant that analyzes income, recurring expenses, and upcoming calendar events to flag potential cash-flow shortfalls before they happen.",
          tags: ["Python", "AI Workflows", "Forecasting"],
          caption: "Academic & Applied AI Project · 2026",
          accentColor: "#7da18e",
          iconBg: "linear-gradient(135deg, #3b5949, #7da18e)",
          iconLabel: "CF",
          mockupType: "iphone",
          mockupScreen: {
            header: "Cash Flow Agent",
            subtitle: "Shortfall early-warning engine",
            metric: "Alert: +14 Days",
            badge: "2026",
            gradient: "linear-gradient(155deg, #10241b 0%, #1d3c2e 60%, #2c5944 100%)",
            previewLines: [
              "Income vs. expense trend analysis",
              "Upcoming event cost impact check",
              "Proactive shortfall warning alerts",
            ],
          },
        },
        {
          id: "app-2",
          title: "VOSTECH Automation Engine",
          categoryTag: "N8N · ENTERPRISE AUTOMATION",
          description:
            "End-to-end business automation pipelines co-founded and delivered at VOSTECH for SMEs and enterprises—connecting CRMs, notifications, and AI agents.",
          tags: ["n8n", "Agentic AI", "APIs"],
          caption: "Co-Founder @ VOSTECH · Nagpur",
          accentColor: "#93c5fd",
          iconBg: "linear-gradient(135deg, #1e293b, #475569)",
          iconLabel: "VO",
          mockupType: "iphone",
          mockupScreen: {
            header: "VOSTECH Ops",
            subtitle: "Automated business pipelines",
            metric: "SME & Enterprise",
            badge: "AGENCY",
            gradient: "linear-gradient(155deg, #0b1120 0%, #172554 60%, #1e3a8a 100%)",
            previewLines: [
              "Custom n8n multi-step workflows",
              "AI-assisted triage & reporting",
              "Reliable webhook orchestration",
            ],
          },
        },
      ],
    },
    {
      slug: "graphic-design",
      title: "Graphic Design",
      shortLabel: "Graphic",
      description:
        "Technical architecture visuals, hackathon pitch decks, and brand identity assets for tech ventures.",
      doorColor: "#c85a2b",
      doorTrimColor: "#8f3b17",
      doorHighlight: "#ea7a49",
      glowColor: "rgba(234, 122, 73, 0.35)",
      stickyNoteBg: "#fef08a",
      stickyNoteText: "#1c1917",
      showInDoorsSection: true,
      bullets: [
        "Hackathon & investor pitch decks",
        "AI system architecture diagrams",
        "Brand identity for VOSTECH",
        "TechFest & campus ambassador visuals",
        "Clean technical presentation kits",
      ],
      projects: [
        {
          id: "gd-1",
          title: "VOSTECH Brand & Pitch Kit",
          categoryTag: "BRANDING · AGENCY",
          description:
            "Visual identity, service one-pagers, and client proposal decks for VOSTECH's n8n automation services.",
          tags: ["Brand Identity", "Pitch Deck", "Systems"],
          caption: "VOSTECH · 2026",
          accentColor: "#ea7a49",
          iconBg: "linear-gradient(135deg, #9a3412, #ea580c)",
          iconLabel: "VT",
          mockupType: "canvas",
          mockupScreen: {
            header: "VOSTECH Identity",
            subtitle: "Automation-services agency kit",
            metric: "Client Ready",
            badge: "BRANDING",
            gradient: "linear-gradient(145deg, #27120b 0%, #5c2410 60%, #9a3412 100%)",
            previewLines: [
              "Service architecture diagrams",
              "Proposal & ROI deck templates",
              "Minimalist dark/light assets",
            ],
          },
        },
        {
          id: "gd-2",
          title: "National TechFest & Hackathon Visuals",
          categoryTag: "PRESENTATIONS · TECHFEST",
          description:
            "Technical showcase decks and visual storytelling supporting a Top 20 national finish at IIT Hyderabad TechFest and IIT Bombay TechFest outreach.",
          tags: ["Pitch Design", "Data Viz", "Storytelling"],
          caption: "IIT Hyderabad & IIT Bombay TechFest",
          accentColor: "#fb923c",
          iconBg: "linear-gradient(135deg, #7c2d12, #f97316)",
          iconLabel: "TF",
          mockupType: "canvas",
          mockupScreen: {
            header: "TechFest Showcase",
            subtitle: "Top 20 National Finish · IIT Hyderabad",
            metric: "Top 20",
            badge: "NATIONAL",
            gradient: "linear-gradient(145deg, #1f0e08 0%, #4a1c0b 60%, #c2410c 100%)",
            previewLines: [
              "Clear problem-to-architecture slides",
              "Campus ambassador campaign visuals",
              "High-contrast demo storytelling",
            ],
          },
        },
      ],
    },
    {
      slug: "photography",
      title: "Photography",
      shortLabel: "Photo",
      description:
        "Satellite & remote-sensing imagery exploration alongside visual documentation from hackathons and campus tech events.",
      doorColor: "#4b5563",
      doorTrimColor: "#1f2937",
      doorHighlight: "#9ca3af",
      glowColor: "rgba(156, 163, 175, 0.3)",
      stickyNoteBg: "#fef08a",
      stickyNoteText: "#18181b",
      showInDoorsSection: false,
      bullets: [
        "Multispectral & SAR satellite imagery (TriNetra)",
        "Hackathon & TechFest event moments",
        "Clean minimal workspace & hardware frames",
        "Color-graded editorial sets",
        "Web-optimized high-res delivery",
      ],
      projects: [
        {
          id: "ph-1",
          title: "Earth Observation — SEN12MS Frames",
          categoryTag: "SATELLITE IMAGERY · COMPUTER VISION",
          description:
            "Curated SAR, optical, multispectral, and hyperspectral earth-observation pairs powering cross-modal retrieval in TriNetra.",
          tags: ["SAR", "Optical", "RemoteCLIP"],
          caption: "ISRO Bharatiya Antariksh Hackathon 2026",
          accentColor: "#9ca3af",
          iconBg: "linear-gradient(135deg, #1f2937, #6b7280)",
          iconLabel: "EO",
          mockupType: "gallery",
          mockupScreen: {
            header: "SEN12MS Retrieval",
            subtitle: "Cross-sensor visual alignment",
            metric: "4 Sensor Modes",
            badge: "ISRO 2026",
            gradient: "linear-gradient(145deg, #111827 0%, #1f2937 60%, #374151 100%)",
            previewLines: [
              "SAR-to-optical similarity matching",
              "ViT feature space visualization",
              "Multispectral band inspection",
            ],
          },
        },
      ],
    },
  ] as ServiceDoor[],
  story: {
    label: "My story",
    headline: "Let's go back in time.",
    entries: [
      {
        id: "story-1",
        year: "2026",
        dateRange: "MAY 2026 – PRESENT",
        role: "Co-Founder",
        company: "VOSTECH",
        location: "Nagpur, India",
        bullets: [
          "Co-founded and run an automation-services agency delivering n8n-based business automation to SMEs and enterprises.",
          "Building AI Enterprise Knowledge Agent (FastAPI, React, ChromaDB, Gemini API, Docker) and TriNetra for ISRO Bharatiya Antariksh Hackathon 2026.",
        ],
      },
      {
        id: "story-2",
        year: "2026",
        dateRange: "APR 2026 – MAY 2026",
        role: "Python Developer Intern",
        company: "Widesoftech Pvt. Ltd.",
        location: "Nagpur, India",
        bullets: [
          "Contributed Python development and software implementation work within the engineering team.",
          "Designed AI Cash Flow Agent (Python, AI Workflows) to analyze income, expenses, and upcoming events for shortfall alerts.",
        ],
      },
      {
        id: "story-3",
        year: "2025",
        dateRange: "CERTIFICATIONS & TECHFEST",
        role: "Cybersecurity & AI Intern · TechFest Lead",
        company: "Palo Alto Networks Academy (AICTE–EduSkills)",
        location: "Remote / National",
        bullets: [
          "Completed Cybersecurity Fundamentals and AI in Cyber Security Internship (Grade A).",
          "Led a team to a Top 20 national finish at IIT Hyderabad TechFest; served as College Ambassador for IIT Bombay TechFest.",
        ],
      },
      {
        id: "story-4",
        year: "2024",
        dateRange: "2024 – 2028 (EXPECTED)",
        role: "B.Tech in Artificial Intelligence",
        company: "J D College of Engineering and Management",
        location: "Nagpur, Maharashtra",
        bullets: [
          "Pre-final year undergraduate maintaining a 9.0 / 10.0 CGPA.",
          "Solved 50+ algorithmic problems on LeetCode; focused on RAG systems, FastAPI backends, and automated LLM evaluation.",
        ],
      },
      {
        id: "story-5",
        year: "2023",
        dateRange: "2021 – 2023",
        role: "Class XII HSC & Class X SSC",
        company: "St. Paul Junior College · Shahu's Garden Convent",
        location: "Nagpur, Maharashtra",
        bullets: [
          "Completed Class XII HSC at St. Paul Junior College, Nagpur (2023).",
          "Completed Class X SSC at Shahu's Garden Convent and High School, Nagpur with 81% (2021).",
        ],
      },
    ] as StoryEntry[],
  },
  contact: {
    statusLabel: "AVAILABLE FOR REMOTE INTERNSHIPS & WORK",
    headlineLine1: "Got a project?",
    headlineLine2: "Let's build it together.",
    description:
      "Pre-final year B.Tech AI student (9.0 CGPA) building RAG systems, FastAPI backends, and n8n/agentic automations. Tell me what you're building and I'll get back to you within a day.",
    emailPlaceholder: "your@email.com",
    secondaryCta: "See my work",
    footerColumns: {
      work: [
        { label: "Web Development", slug: "web-development" as ServiceSlug },
        { label: "App Development", slug: "app-development" as ServiceSlug },
        { label: "UI/UX Design", slug: "ui-ux-design" as ServiceSlug },
        { label: "Graphic Design", slug: "graphic-design" as ServiceSlug },
        { label: "Photography", slug: "photography" as ServiceSlug },
      ],
      navigate: [
        { label: "Home", target: "hero" },
        { label: "My story", target: "my-story" },
        { label: "Contact", target: "contact" },
      ],
    },
  },
};
