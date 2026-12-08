// Real content — matches docs/PRD.md §2 and the approved FIBER canvas 1:1.
// Case-study copy is drawn verbatim from Arnab_Das_Resume.pdf (the public résumé,
// not the internal AionOS one) — nothing here goes beyond what's already public.
// Steps AI (contract, Nov – Dec 2026) copy is written from Arnab's own work notes, at feature level only:
// no client names, ticket numbers or internal figures.

export const nav = {
  brand: "Arnab Das",
  links: [
    { label: "WORK", href: "#work" },
    { label: "ABOUT", href: "#about" },
    { label: "SKILLS", href: "#skills" },
  ],
  contact: { label: "CONTACT", href: "#contact" },
};

export const hero = {
  status: "OPEN TO OPPORTUNITIES",
  // Each word carries the canvas's exact "resolving into focus" offsets —
  // the animation drives these values to 0/1/none, it doesn't invent new ones.
  headlineWords: [
    { text: "Building", y: 0, opacity: 1, blur: 0 },
    { text: "real-time", y: 0, opacity: 1, blur: 0, break: true },
    { text: "Voice", y: 6, opacity: 0.96, blur: 0.2 },
    { text: "AI", y: 14, opacity: 0.88, blur: 0.5, accent: true },
    { text: "&", y: 18, opacity: 0.82, blur: 0.7 },
    { text: "AI-native", y: 26, opacity: 0.76, blur: 1, break: true },
    { text: "platforms.", y: 40, opacity: 0.68, blur: 1.5 },
  ],
  subhead:
    "Software Engineer, 4 years — most recently on a contract at Steps AI, building phone and WhatsApp voice agents. Before that, lead engineer on an enterprise voice-AI platform and sole technical owner of a 17-repo SaaS codebase at AionOS. IIT Roorkee.",
  primaryCta: { label: "View Work", href: "#work" },
  secondaryCta: { label: "Download Résumé", href: "/resume.pdf" },
};

export const impactStats = [
  { value: 164, suffix: "×", label: "FACE-MATCH SPEEDUP" },
  { value: 97, suffix: "%", label: "TRANSCRIPT ACCURACY" },
  { value: 13, suffix: "", label: "SECURITY VULNS CLOSED" },
  { value: 95, suffix: "%+", label: "FACE-ID ACCURACY" },
  { value: 40, suffix: "%", label: "FASTER SEARCH INDEXING — ARTHINK AI" },
  { value: 4, suffix: "", label: "YEARS SHIPPING PRODUCTION CODE" },
];

export const about = {
  eyebrow: "ABOUT",
  heading: "Background",
  leadParagraphs: [
    "I'm a Software Engineer with 4 years building production AI systems and full-stack platforms. Most recently, on a contract at Steps AI, I worked on voice and agentic AI: phone and WhatsApp voice agents, the tools they use mid-call, and an omnichannel agent that follows one customer across chat and calls. Before that, at AionOS, I was lead engineer on a multi-channel, multilingual Voice AI platform delivering sub-400ms latency and 97% transcript accuracy for enterprise airline and contact-centre clients — backed by end-to-end ownership of a 17-repo multi-tenant SaaS platform on Azure.",
    "Earlier, I built chatbot and healthcare-PWA infrastructure at ARThink AI, automated enterprise HR workflows at SRM Software, and shipped production front-ends solo across four early-career ventures — e-commerce, EdTech, and hyperlocal retail. At AionOS I also led PR review and technical hiring for a 5-person engineering team, and I'm an IIT Roorkee Integrated M.Tech graduate.",
  ],
  pillars: [
    {
      index: "01",
      title: "Voice AI & Telephony",
      body: "Cut first-audio latency ~6× on a live enterprise voice platform.",
    },
    {
      index: "02",
      title: "Security Engineering",
      body: "Closed 13 vulnerabilities in a platform-wide RBAC sprint.",
    },
    {
      index: "03",
      title: "Computer Vision",
      body: "Architected a 9-analysis-type CV platform, 95%+ accuracy.",
    },
    {
      index: "04",
      title: "Full-Stack & Infra",
      body: "4 years, 4 companies — from founding engineer to enterprise platform owner.",
    },
  ],
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  tags: { label: string; accent?: boolean }[];
  accent: "teal" | "indigo" | "violet" | "amber" | "rose" | "sky";
  icon:
    | "network"
    | "phone-call"
    | "headset"
    | "messages-square"
    | "audio-waveform"
    | "eye"
    | "video"
    | "scan-face"
    | "landmark"
    | "map-pinned"
    | "bot"
    | "heart-pulse"
    | "workflow"
    | "shopping-cart"
    | "credit-card"
    | "rocket"
    | "store"
    | "globe"
    | "smartphone"
    | "layout-dashboard";
  featured?: boolean;
};

// Navodaya Studiz — a product built and shipped end to end (website, Android app, admin dashboard).
// Shown in its own "Products" section, deliberately without dates.
export const navodayaProjects: Project[] = [
  {
    slug: "navodaya-web",
    name: "Navodaya Studiz Website",
    summary: "Public site for an exam-prep institute, with admin-editable content.",
    tags: [{ label: "NEXT.JS", accent: true }, { label: "SEO" }, { label: "CLOUD RUN" }],
    accent: "sky",
    icon: "globe",
    featured: true,
  },
  {
    slug: "navodaya-app",
    name: "Navodaya Studiz Android App",
    summary: "Student app for lessons, notes and CBT-style mock tests, on Google Play.",
    tags: [{ label: "REACT NATIVE", accent: true }, { label: "OTA UPDATES" }],
    accent: "teal",
    icon: "smartphone",
  },
  {
    slug: "navodaya-admin",
    name: "Navodaya Studiz Admin Dashboard",
    summary: "Operations console for courses, content, students and payments.",
    tags: [{ label: "REDUX TOOLKIT" }, { label: "RBAC" }],
    accent: "violet",
    icon: "layout-dashboard",
  },
];

// Steps AI — contract role, Nov – Dec 2026.
export const stepsaiProjects: Project[] = [
  {
    slug: "stepsai-voice-agents",
    name: "Phone & WhatsApp Voice Agents",
    summary: "AI agents that answer and place real calls over SIP and WhatsApp.",
    tags: [{ label: "LIVEKIT", accent: true }, { label: "PLIVO" }, { label: "SARVAM" }],
    accent: "teal",
    icon: "phone-call",
    featured: true,
  },
  {
    slug: "stepsai-omnichannel",
    name: "Omnichannel Chat + Voice Agent",
    summary: "One customer across WhatsApp chat and phone calls, with shared memory.",
    tags: [{ label: "LANGGRAPH" }, { label: "REDIS" }, { label: "WHATSAPP" }],
    accent: "violet",
    icon: "messages-square",
  },
  {
    slug: "stepsai-turn-fix",
    name: "Voice Turn-Taking Fix",
    summary: "Traced and fixed a production bug where agents went silent mid-call.",
    tags: [{ label: "LIVEKIT" }, { label: "TEMPO" }, { label: "LOKI" }],
    accent: "amber",
    icon: "audio-waveform",
  },
];

// AionOS — full-time role, Feb 2025 – Oct 2026.
export const projects: Project[] = [
  {
    slug: "uniweave",
    name: "UniWeave",
    summary: "17-repo enterprise voice-AI SaaS platform, sole technical owner.",
    tags: [{ label: "LIVEKIT", accent: true }, { label: "RBAC" }, { label: "JWT" }],
    accent: "teal",
    icon: "network",
    featured: true,
  },
  {
    slug: "saudia-voice-ai",
    name: "Saudia Voice AI",
    summary: "Enterprise multilingual voice assistant, Microsoft-sponsored.",
    tags: [{ label: "AZURE OPENAI" }, { label: "TWILIO" }],
    accent: "indigo",
    icon: "headset",
  },
  {
    slug: "intellivision",
    name: "IntelliVision",
    summary: "9-analysis-type computer vision platform, solo-architected.",
    tags: [{ label: "FASTAPI" }, { label: "YOLOV8" }],
    accent: "violet",
    icon: "eye",
  },
  {
    slug: "intellivideo",
    name: "IntelliVideo",
    summary: "Video intelligence and person-identification MVP.",
    tags: [{ label: "DEEPFACE" }, { label: "FAISS" }],
    accent: "amber",
    icon: "video",
  },
  {
    slug: "indiaai-face-auth",
    name: "IndiaAI Face Authentication",
    summary: "Government of India duplicate-detection challenge.",
    tags: [{ label: "FACENET" }, { label: "NUMPY" }],
    accent: "rose",
    icon: "scan-face",
  },
  {
    slug: "oman-data-portal",
    name: "Central Bank of Oman Data Portal",
    summary: "Regulatory data-collection frontend, ~8,000 lines, 28-hour sprint.",
    tags: [{ label: "REACT" }, { label: "SHEETJS" }],
    accent: "sky",
    icon: "landmark",
  },
];

// ARThink AI — full-time role, Jan 2024–Jan 2025. Same public-résumé sourcing.
export const arthinkProjects: Project[] = [
  {
    slug: "quadzai",
    name: "QuadzAI",
    summary: "Intelligent chatbot platform — ARThink AI.",
    tags: [{ label: "CHROMADB", accent: true }, { label: "PINECONE" }],
    accent: "teal",
    icon: "bot",
  },
  {
    slug: "onfit-ai",
    name: "OnFit AI",
    summary: "Healthcare PWA and mobile app, real-time patient tooling.",
    tags: [{ label: "WEBRTC" }, { label: "FIREBASE" }],
    accent: "violet",
    icon: "heart-pulse",
  },
  {
    slug: "telangana-govt-widget",
    name: "Telangana Government Widget Programme",
    summary: "Real-time tracking for state social schemes.",
    tags: [{ label: "NODE.JS" }, { label: "REST APIS" }],
    accent: "amber",
    icon: "map-pinned",
  },
];

// Before ARThink AI — SRM Software and five early-career ventures/internships.
export const earlyCareerProjects: Project[] = [
  {
    slug: "srm-hr-automation",
    name: "HR Workflow Automation",
    summary: "Enterprise HR tooling — SRM Software Inc.",
    tags: [{ label: "GROOVY" }, { label: "ANGULAR" }],
    accent: "indigo",
    icon: "workflow",
  },
  {
    slug: "tradebuilder",
    name: "Tradebuilder Technologies",
    summary: "E-commerce dashboards and order management.",
    tags: [{ label: "NEXT.JS" }, { label: "NODE.JS" }],
    accent: "amber",
    icon: "shopping-cart",
  },
  {
    slug: "adwaita-educare",
    name: "Adwaita Educare",
    summary: "OTP auth and payments for an EdTech platform.",
    tags: [{ label: "JWT" }, { label: "RAZORPAY" }],
    accent: "violet",
    icon: "credit-card",
  },
  {
    slug: "zixwer",
    name: "Zixwer",
    summary: "Founding front-end engineer, zero to production.",
    tags: [{ label: "FOUNDING ENGINEER" }],
    accent: "teal",
    icon: "rocket",
  },
  {
    slug: "bechho",
    name: "Bechho",
    summary: "Hyperlocal business platform, sole front-end developer.",
    tags: [{ label: "SOLO PROJECT" }],
    accent: "indigo",
    icon: "store",
  },
];

export type CaseStudy = {
  problem: string;
  approach: string;
  stack: string[];
  outcome: string;
  links?: { label: string; href: string }[];
};

export const caseStudies: Record<string, CaseStudy> = {
  "navodaya-web": {
    problem:
      "A coaching institute for Jawahar Navodaya Vidyalaya and competitive exams needed an online home: a fast, search-friendly site where students and parents find courses, centres and contact details.",
    approach:
      "Server-rendered Next.js public pages with SEO metadata; content the institute edits itself from the admin dashboard (about page, gallery, centres with map embeds, testimonials); an enquiry pipeline; Razorpay payments confirmed by HMAC-verified webhooks. Deployed on Google Cloud Run with MongoDB Atlas.",
    stack: ["NEXT.JS", "TYPESCRIPT", "TAILWIND CSS", "NODE/EXPRESS", "MONGODB", "CLOUD RUN"],
    outcome:
      "Live at navodayastudiz.com. Content updates are made from the admin dashboard, with no redeploy needed.",
    links: [{ label: "Visit navodayastudiz.com", href: "https://navodayastudiz.com" }],
  },
  "navodaya-app": {
    problem:
      "Students needed to study on their phones: recorded lessons, notes and exam-style practice, with paid content protected and enrolment status always correct.",
    approach:
      "React Native app with phone + password or PIN login and email-OTP reset; enrolment-gated video and short-lived signed links for PDF notes; a CBT-style, one-question-per-screen mock-test engine with answer review; multi-language support; screen-capture protection on notes and tests; over-the-air updates so fixes ship without a store release.",
    stack: ["REACT NATIVE", "TYPESCRIPT", "REACT NAVIGATION", "NODE/EXPRESS", "MONGODB", "GCS"],
    outcome:
      "Published on Google Play after a closed-testing round, with JavaScript fixes delivered as over-the-air updates.",
    links: [
      {
        label: "Get it on Google Play",
        href: "https://play.google.com/store/apps/details?id=com.navodayastudiz.app",
      },
    ],
  },
  "navodaya-admin": {
    problem:
      "The institute's staff needed to run everything themselves: courses, lessons, mock tests, students, enrolments and pricing, without a developer in the loop.",
    approach:
      "A role-based admin zone in the same Next.js codebase (Redux Toolkit), backed by an Express + TypeScript API with JWT auth and RBAC: course and content management, a question editor with passages and images, discount pricing, enquiries, enrolments and a live/test payment switch.",
    stack: ["NEXT.JS", "REDUX TOOLKIT", "EXPRESS", "TYPESCRIPT", "MONGODB", "JWT / RBAC"],
    outcome:
      "Day-to-day operations are run by the institute's own team. It is private to staff, so it isn't publicly linked.",
  },
  "stepsai-voice-agents": {
    problem:
      "The platform's AI agents could only chat. Merchants needed them to answer and place real phone and WhatsApp calls, in Indian languages, on a carrier that stays affordable at scale.",
    approach:
      "A LiveKit voice worker with Sarvam speech in and out (Cartesia added later), a carrier layer for Exotel and Plivo managed from the admin panel, WhatsApp Calling through LiveKit's WhatsApp connector, and in-call tools: bookings, callbacks, WhatsApp messages, payment links and a warm handoff to a person.",
    stack: ["LIVEKIT", "PLIVO", "WHATSAPP CALLING", "SARVAM", "FASTAPI", "NESTJS"],
    outcome:
      "Inbound and outbound phone and WhatsApp calls on one voice stack. Plivo chosen for India and the US after a cost comparison against Exotel.",
  },
  "stepsai-omnichannel": {
    problem:
      "A merchant's chat agent and voice agent knew nothing about each other, so a customer who moved from WhatsApp chat to a call had to start over.",
    approach:
      "Linked the two agents as a pair on one WhatsApp number. The chat agent can offer a call that starts once the customer taps Allow; each customer's last five chats and calls go into both agents' prompts, matched by phone number and cached in Redis; during a call the agent can send links and details into the chat.",
    stack: ["LANGGRAPH", "POSTGRESQL", "REDIS", "META WHATSAPP API"],
    outcome:
      "One continuous conversation across chat and voice, with private call notes kept out of what the customer sees.",
  },
  "stepsai-turn-fix": {
    problem:
      "On live calls the agent went quiet mid-conversation, then kept asking whether the caller was still there; a caller who asked for English drifted back to Telugu.",
    approach:
      "Lined up Grafana Tempo traces and Loki logs from three test calls and found our speech-to-text wrapper closing the caller's turn before the transcript arrived, so each reply was cancelled and the agent stayed one turn behind. Held the end of speech until the matching transcript (capped at 2 s) and made a requested language stick for the rest of the call.",
    stack: ["LIVEKIT", "SARVAM STT", "GRAFANA TEMPO", "LOKI", "PYTHON"],
    outcome:
      "Fix released to production the same day, with regression tests for the late-transcript cases.",
  },
  uniweave: {
    problem:
      "17-repo multi-tenant platform, zero handoff documentation, cross-org data isolation not guaranteed.",
    approach:
      "Became primary owner in 2 weeks; ran an RBAC hardening sprint; led a 4-service backend consolidation and a zero-downtime JWT migration from RS512 to HS256.",
    stack: ["LIVEKIT", "NODE/TS", "POSTGRESQL", "REDIS"],
    outcome:
      "13 vulnerabilities closed, full tenant isolation, 245+ files consolidated and verified byte-for-byte.",
  },
  "saudia-voice-ai": {
    problem:
      "Enterprise airline voice AI needed sub-second latency and high accuracy across English, Arabic and French, with resilient sessions across disconnects.",
    approach:
      "Integrated Azure OpenAI Realtime API with Twilio telephony and LiveKit transport; fixed a LiveKit agent race condition cutting first-audio latency ~6×; migrated context retrieval from ChromaDB to Pinecone; added Redis-backed conversation continuity.",
    stack: ["AZURE OPENAI", "TWILIO", "LIVEKIT", "PINECONE", "REDIS"],
    outcome:
      "Sub-400ms response latency, 97% transcript accuracy, 52% fewer support tickets, 97% uptime.",
  },
  intellivision: {
    problem:
      "Needed a unified computer-vision platform covering 9 distinct analysis types without locking into one LLM vendor or a central API cost bottleneck.",
    approach:
      "Architected a FastAPI + Celery backend with a React/Redux frontend; built a BYOK multi-provider LLM layer (5 providers) with Fernet-encrypted key storage; shipped a sub-2s webcam live demo and a 20+ component design system.",
    stack: ["FASTAPI", "CELERY", "REACT", "YOLOV8"],
    outcome:
      "9 production analysis types shipped, 46 UI mockups delivered, migrated SQLite to PostgreSQL for production scale.",
  },
  intellivideo: {
    problem:
      "Needed a video-intelligence MVP for person identification and multimodal search, delivered in a single sprint, running efficiently on limited GPU memory.",
    approach:
      "Built a dual face-recognition pipeline (DeepFace ArcFace + InsightFace) with async Celery processing; integrated 5 AI models (Whisper, BLIP, CLIP, YOLOv8, SentenceTransformer) behind a lazy-loading architecture with FAISS vector search.",
    stack: ["DEEPFACE", "INSIGHTFACE", "FAISS", "GCP"],
    outcome: "95%+ identification accuracy, 40% memory reduction, 99.5% uptime on GPU-accelerated GCP.",
  },
  "indiaai-face-auth": {
    problem:
      "A Government of India duplicate-detection challenge needed face-matching across 5,000+ records fast enough for real-time submission review.",
    approach:
      "Replaced O(n) sequential comparison with vectorised NumPy cosine similarity over FaceNet embeddings; migrated the backend from Flask to FastAPI with dual-layer API-key + JWT security; built a React/Redux admin dashboard.",
    stack: ["FACENET", "NUMPY", "FASTAPI", "REACT"],
    outcome: "164× performance improvement — 90s down to under 1s per submission.",
  },
  "oman-data-portal": {
    problem:
      "A central bank needed a regulatory data-collection portal with multi-role access and strict spreadsheet validation, on a very tight timeline.",
    approach:
      "Delivered the full frontend (~8,000 lines of TypeScript/React) in a 28-hour sprint — multi-role authentication across 4 user roles and a SheetJS Excel validation engine enforcing 15+ regulatory compliance rules.",
    stack: ["REACT", "TYPESCRIPT", "SHEETJS"],
    outcome: "Shipped and deployed to a production VM within the sprint window, across 4 distinct user roles.",
  },
  quadzai: {
    problem: "An intelligent chatbot platform needed accurate semantic search and fast content indexing.",
    approach:
      "Built Python vector-search APIs on ChromaDB and Pinecone for semantic search, integrated OpenAI LLMs for context-aware responses, and shipped Node.js APIs for web scraping, PDF text extraction, and MongoDB storage.",
    stack: ["PYTHON", "CHROMADB", "PINECONE", "NODE.JS", "MONGODB"],
    outcome: "25% more accurate search results, 40% faster indexing.",
  },
  "srm-hr-automation": {
    problem: "Manual HR workflows on a production-grade enterprise tool were slow and error-prone.",
    approach:
      "Automated HR workflows with Groovy scripting and enhanced the Angular-based frontend serving the tool.",
    stack: ["GROOVY", "ANGULAR"],
    outcome: "60% fewer manual tasks, 99.9% uptime maintained, client satisfaction up 25%.",
  },
  zixwer: {
    problem: "A young company needed front-end architecture and product delivery across three different verticals at once.",
    approach:
      "Took founding-engineer ownership of front-end architecture and product development across educational, construction, and travel-management platforms, from zero to production.",
    stack: ["FRONT-END ARCHITECTURE"],
    outcome: "Three production platforms shipped as the sole founding front-end engineer.",
  },
  tradebuilder: {
    problem: "An e-commerce operation needed real-time order visibility and a reliable admin dashboard.",
    approach: "Built Next.js/Node.js e-commerce dashboards and real-time order-management APIs.",
    stack: ["NEXT.JS", "NODE.JS"],
    outcome: "30% reduction in reported downtime.",
  },
  "adwaita-educare": {
    problem: "An EdTech platform needed reliable onboarding and payment collection.",
    approach: "Implemented OTP-based registration with JWT authentication and Razorpay payment integration.",
    stack: ["JWT", "RAZORPAY"],
    outcome: "30% higher onboarding success rate.",
  },
  bechho: {
    problem: "A hyperlocal business platform needed a front-end built from scratch, solo.",
    approach: "Delivered the complete front-end as the sole front-end developer on the project.",
    stack: ["SOLO PROJECT"],
    outcome: "Hyperlocal business management platform shipped end-to-end by one developer.",
  },
  "onfit-ai": {
    problem:
      "A healthcare PWA and mobile app needed reliable real-time communication, secure push notifications, and enterprise-grade patient features across web and Android.",
    approach:
      "Built Socket.IO real-time infrastructure and a two-user WebRTC video-consultation PoC, upgraded Firebase Cloud Messaging to HTTPS v1, automated Android releases via Expo EAS, and shipped file-sharing, real-time patient dashboards, and Google Fit integration.",
    stack: ["SOCKET.IO", "WEBRTC", "FIREBASE", "EXPO EAS"],
    outcome: "99% uptime, 30% lower data-breach risk, 50% less manual deployment effort.",
  },
  "telangana-govt-widget": {
    problem:
      "Government social schemes across rural and remote regions had no real-time tracking or multi-platform reporting infrastructure.",
    approach:
      "Designed a scalable backend architecture and high-performance data APIs for real-time scheme tracking and multi-platform policy reporting.",
    stack: ["NODE.JS", "REST APIS"],
    outcome: "40% fewer administrative delays, real-time visibility into scheme delivery.",
  },
};

export type WorkChapter = {
  slug: string;
  eyebrow: string;
  heading: string;
  subhead: string;
  projects: Project[];
};

export const workChapters: WorkChapter[] = [
  {
    slug: "stepsai",
    eyebrow: "NOV — DEC 2026 · CONTRACT",
    heading: "Steps AI",
    subhead: "Voice and agentic AI for a chat-and-voice customer platform.",
    projects: stepsaiProjects,
  },
  {
    slug: "aionos",
    eyebrow: "2025 — 2026",
    heading: "AionOS",
    subhead: "Voice AI, computer vision, and a 17-repo SaaS platform.",
    projects,
  },
  {
    slug: "arthink",
    eyebrow: "2024 — 2025",
    heading: "ARThink AI",
    subhead: "Chatbots, a healthcare PWA, and government data infrastructure.",
    projects: arthinkProjects,
  },
  {
    slug: "early-career",
    eyebrow: "2020 — 2023",
    heading: "Early Career",
    subhead: "SRM Software and four early-career ventures.",
    projects: earlyCareerProjects,
  },
];

export const productChapter: WorkChapter = {
  slug: "navodaya-studiz",
  eyebrow: "PRODUCT · BUILT END TO END",
  heading: "Navodaya Studiz",
  subhead:
    "An exam-prep platform: website, Android app and admin dashboard. Designed, built and shipped solo, from architecture to Play Store release.",
  projects: navodayaProjects,
};

export const timeline = [
  {
    date: "NOV — DEC 2026",
    role: "Software Engineer (Contract)",
    company: "Steps AI",
    body: "Voice and agentic AI: phone and WhatsApp voice agents, in-call tools, a linked chat-and-voice agent, production call fixes.",
  },
  {
    date: "FEB 2025 — OCT 2026",
    role: "Software Engineer",
    company: "AionOS",
    body: "Lead engineer on an enterprise voice-AI platform; sole owner of UniWeave; also shipped IntelliVision and IntelliVideo.",
  },
  {
    date: "JAN 2024 — JAN 2025",
    role: "Software Engineer",
    company: "ARThink AI",
    body: "QuadzAI chatbot platform, OnFit AI healthcare PWA.",
  },
  {
    date: "JAN — SEP 2023",
    role: "Junior Software Engineer",
    company: "SRM Software Inc",
    body: "HR workflow automation, Angular frontend.",
  },
  {
    date: "2020 — 2022",
    role: "Full-stack Intern",
    company: "multiple",
    body: "E-commerce, fintech, healthcare, EdTech.",
  },
];

export const skills = [
  {
    title: "LANGUAGES",
    items: ["Python", "TypeScript", "JavaScript", "HTML", "CSS"],
  },
  {
    title: "FRONTEND",
    items: ["React", "Next.js", "React Native", "Tailwind CSS"],
  },
  {
    title: "BACKEND",
    items: ["FastAPI", "Django", "Flask", "PostgreSQL", "Redis"],
  },
  {
    title: "CLOUD & TOOLING",
    items: ["Docker", "Azure", "GCP", "Git", "GitHub", "Play Console"],
  },
  {
    title: "VOICE & TELEPHONY",
    items: ["LiveKit", "Twilio", "WebRTC", "SIP", "Genesys", "CZentrix"],
  },
  {
    title: "CONVERSATIONAL AI",
    items: ["Azure OpenAI Realtime", "Ultravox", "STT", "TTS", "LLM", "STS"],
  },
  {
    title: "SECURITY",
    items: ["JWT", "RBAC", "OAuth2", "Webhook HMAC"],
  },
  {
    title: "COMPUTER VISION",
    items: ["YOLOv8", "DeepFace", "InsightFace", "OpenCV"],
  },
];

export const contact = {
  heading: "Let's talk.",
  subhead: "Open to Senior/Full-Stack and AI-native platform roles.",
  email: "imarnab01@gmail.com",
  phone: "+91 6296540769",
  linkedin: {
    label: "LINKEDIN.COM/IN/ARNAB-DAS-2A5039182",
    href: "https://www.linkedin.com/in/arnab-das-2a5039182/",
  },
  resumeHref: "/resume.pdf",
};
