import { Project, Service, GearItem, Stat } from "./types";

export const MARQUEE_ITEMS: string[] = [
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "Supabase",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Flutter",
  "Tailwind CSS",
  "REST APIs",
  "Row Level Security",
  "Local AI · Ollama",
  "Gemini API",
  "Socket.IO",
  "Technical SEO",
  "Git / GitHub",
  "Netlify",
  "Sony A7 IV",
  "DJI RS4",
  "DaVinci Resolve"
];

export const CODE_TAGS: string[] = [
  "COMPILE_OK ✓",
  "PUSH_SUCCESS ✓",
  "RESOLVED ✓",
  "DEP_STAGE ✓",
  "DEPLOYED ✓",
  "MERGED ✓",
  "STATUS_200 ✓",
  "DB_CONNECTED ✓",
  "SEO_RANK_1 ✓",
  "A7IV_REC ✓",
  "CWD_STABLE ✓"
];

export const SERVICES: Service[] = [
  {
    id: "svc-1",
    num: "SVC/01",
    title: "Web Apps & Full-Stack",
    description: "Fast, clean web apps from idea to launch — React + TypeScript on the front, Node.js or Supabase behind it, deployed and ready to use.",
    technologies: ["REACT", "TYPESCRIPT", "NODE.JS"],
    icon: "code"
  },
  {
    id: "svc-2",
    num: "SVC/02",
    title: "ERP & Business Systems",
    description: "Systems that run a business: school ERP, POS and inventory, bookings, payments and fines — with roles, so each person sees only what they should.",
    technologies: ["ERP", "POS", "SUPABASE"],
    icon: "database"
  },
  {
    id: "svc-3",
    num: "SVC/03",
    title: "AI Assistants & Automation",
    description: "Chat and voice assistants, local or cloud AI, and small automations that save hours — built to answer only from your own data.",
    technologies: ["OLLAMA", "GEMINI", "WHISPER"],
    icon: "cpu"
  },
  {
    id: "svc-4",
    num: "SVC/04",
    title: "Websites, SEO & Marketing",
    description: "Business websites that load fast on phones, rank on Google and turn visitors into calls — in English and Amharic.",
    technologies: ["SEO", "EN / አማ", "MOBILE-FIRST"],
    icon: "search"
  },
  {
    id: "svc-5",
    num: "SVC/05",
    title: "Video & Photo Production",
    description: "Brand videos, events and social content shot on cinema gear and edited in-house with Sefed Studio.",
    technologies: ["SONY A7 IV", "DJI RS4", "DAVINCI"],
    icon: "video"
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-school-erp",
    fno: "F/01",
    title: "School ERP — Ethiopia",
    description: "One system that runs a whole school, KG to grade 12: students, staff, attendance, marks, fees, fines and parent access.",
    tags: ["React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind"],
    liveUrl: "https://sefed-school-erp.netlify.app",
    repoUrl: "https://github.com/yata13/schoole-erp-system",
    label: "NEW",
    isNew: true,
    year: "2026",
    role: "Full-Stack Developer & DB Designer",
    longDescription: "A multi-school ERP built for Ethiopian schools. One database serves many schools: every table carries a school_id and Row Level Security keeps each school — and each person — inside their own data. Directors, teachers, finance, registrars, students and parents each get their own view. The live demo has about 800 students, 51 staff and a full term of data, with one-tap demo logins for every role.",
    features: [
      "Multi-school SaaS with Row Level Security on every table",
      "Role views: director, teacher, finance, registrar, student, parent",
      "Attendance, marks, teaching roadmap and report data",
      "Fees, Telebirr / bank / cash payments, expenses and fines (ቅጣት)",
      "Database tests with pgTAP and step-by-step migrations",
      "Live demo with one-tap login per role"
    ],
    images: ["/projects/school-erp-1.webp"]
  },
  {
    id: "proj-gondar-traffic",
    fno: "F/02",
    title: "Gondar Bajaj Control System",
    description: "City vehicle authorization and verification: an admin ERP for HQ plus a Flutter app for officers on the road, sharing one live database.",
    tags: ["React", "Flutter", "Supabase", "Realtime", "PostgreSQL"],
    repoUrl: "https://github.com/yata13/transport-service-information-systems",
    label: "NEW",
    isNew: true,
    year: "2026",
    role: "Full-Stack & Mobile Developer",
    longDescription: "A traffic control system for bajaj (three-wheel taxi) operators in Gondar. Officers use a phone app to verify a driver's digital ID, inspect vehicles and file violation reports. Everything they do appears on the HQ dashboard instantly through Supabase Realtime, and reports made on the website reach every phone the same way. The admin panel is admin-only: admins add and disable officers and see who was checked or banned.",
    features: [
      "Officer phone app: verify a driver's ID, inspect, report violations",
      "HQ dashboard updates live — no refresh needed",
      "Admin-only panel with officer accounts and password control",
      "Bilingual Amharic / English interface"
    ],
    images: ["/projects/transport-1.webp"]
  },
  {
    id: "proj-jarvis",
    fno: "F/03",
    title: "JARVIS — Personal AI Assistant",
    description: "A voice AI assistant that runs 100% on my Windows PC. It listens, answers out loud and remembers me — free, offline, no API key.",
    tags: ["Node.js", "TypeScript", "Ollama", "Whisper", "Local AI"],
    repoUrl: "https://github.com/yata13/jarvis",
    label: "AI",
    isNew: true,
    year: "2026",
    role: "Creator",
    longDescription: "JARVIS is built step by step as clean, swappable modules: a local language model (Llama 3.2 3B through Ollama) as the brain, Windows voice as the mouth, whisper.cpp with push-to-talk as the ears, and a local memory file so it remembers facts about me between restarts. A small server lets me chat with it from my phone over a private Tailscale link, and it can start by itself when the PC turns on.",
    features: [
      "Chat with a local AI model — no cloud, no API costs",
      "Speaks every answer with the built-in Windows voice",
      "Push-to-talk voice input with whisper.cpp",
      "Long-term memory: remember, list and forget facts",
      "Phone chat over a private Tailscale link",
      "Modular design: swap the voice or memory engine in one file"
    ],
    images: ["/projects/jarvis-1.webp"]
  },
  {
    id: "proj-jenboro",
    fno: "F/04",
    title: "Jenboro Gym & Spa Website",
    description: "A bilingual website for an Addis Ababa gym, spa and Moroccan bath — packages, weekly schedule, gallery and booking.",
    tags: ["HTML", "CSS", "JavaScript", "Preact SSR", "EN / አማ"],
    label: "CLIENT",
    isNew: true,
    year: "2026",
    role: "Web Developer · Sefed Studio",
    longDescription: "A client website for Jenboro Gym & Spa, made with Sefed Studio. Every page has its own desktop and mobile layout, an English / Amharic switch that is remembered across pages, a sticky Call · Telegram · Book bar on phones, package tabs, schedule filters, a photo and video gallery, and a booking form. It ships as a fast static site — no server or database needed.",
    features: [
      "Separate desktop and mobile layouts on every page",
      "English / አማርኛ switch remembered page to page",
      "Sticky Call · Telegram · Book bar on phones",
      "Packages tabs, schedule filters and gallery viewer",
      "Booking form with progress bar and confirmation"
    ],
    images: ["/projects/jenboro-1.webp", "/projects/jenboro-2.webp"]
  },
  {
    id: "proj-kidus",
    fno: "F/05",
    title: "Kidus Krative — Showcase Page",
    description: "A phone-first photo and video page for a Gondar wedding and event studio — customers see the work fast, then tap to call.",
    tags: ["React", "TypeScript", "Vite", "Sharp", "FFmpeg"],
    label: "CLIENT",
    isNew: true,
    year: "2026",
    role: "Web Developer",
    longDescription: "Kidus Krative (ቅዱስ ክሬቲቭ) shoots weddings, ሽምግልና, ክርስትና, graduations and events in Gondar. The owner sends this page as a link after a call or DM, so it is built for phones: a bento-style gallery, category chips, and a sticky 'Call to book' bar. A media script turns the client's original photos and videos into small WebP and H.264 copies, so the page stays light on mobile data.",
    features: [
      "Phone-first gallery with category filters",
      "Sticky 'Call to book' and Telegram buttons",
      "Image pipeline: WebP in 3 sizes with EXIF removed",
      "Video pipeline: 720p H.264 with poster frames"
    ],
    images: ["/projects/kidus-1.webp", "/projects/kidus-2.webp"]
  },
  {
    id: "proj-follow-check",
    fno: "F/06",
    title: "Follow Check — Android App",
    description: "See who doesn't follow you back on Instagram, with no login and no password. Your data never leaves the phone.",
    tags: ["Flutter", "Dart", "Android", "GitHub Actions"],
    repoUrl: "https://github.com/yata13/follow-check",
    label: "APP",
    isNew: true,
    year: "2026",
    role: "Creator",
    longDescription: "Follow Check reads the data ZIP that Instagram gives you and compares your followers and following lists on the phone. The release app has no internet permission at all, so nothing is uploaded. GitHub Actions builds a fresh APK on every push, including a version for older phones.",
    features: [
      "No login, no password — reads Instagram's own data export",
      "Works offline; the release build has no internet permission",
      "Shows who doesn't follow back and who unfollowed",
      "Automatic APK builds with GitHub Actions"
    ],
    images: ["/projects/follow-check-1.webp"]
  },
  {
    id: "proj-visit-gondar",
    fno: "F/07",
    title: "Visit Gondar Tourism",
    description: "A tourism platform for my home city: a Flutter visitor app and a React admin dashboard, sharing one Supabase backend.",
    tags: ["Flutter", "React", "TypeScript", "Supabase", "EN / አማ"],
    repoUrl: "https://github.com/yata13/visit-gonder-",
    year: "2026",
    mockupType: "gondar",
    role: "Founder, Architect & Developer",
    longDescription: "A civic tourism project for Gondar, Ethiopia. Visitors find verified hotels, guides and places, book with a deposit, and collect stamps in the 'Gondar Passport' with QR / GPS check-ins, stories and trivia. A bilingual React + TypeScript dashboard lets the city and partners manage listings, bookings and publishing. I designed the full system and pitched it to the City of Gondar.",
    features: [
      "Flutter visitor app + React admin on one Supabase backend",
      "Bookings with deposits and availability",
      "Gondar Passport: QR / GPS check-ins, stories and trivia",
      "Safety map and emergency SOS",
      "Row Level Security and role-based admin",
      "Fully bilingual: English and Amharic"
    ],
    images: [
      "https://i.postimg.cc/GtFLMfWp/photo-2026-07-11-14-16-20.jpg",
      "https://i.postimg.cc/BQCZHd5M/photo-2026-07-11-14-16-34.jpg",
      "https://i.postimg.cc/T16GW9Kw/photo-2026-07-11-14-16-40.jpg",
      "https://i.postimg.cc/MKzq69kF/photo-2026-07-11-14-16-46.jpg"
    ]
  },
  {
    id: "proj-1",
    fno: "F/08",
    title: "Enterprise ERP & POS System",
    description: "Multi-store inventory monitoring, automated checkout sheets, and employee records featuring robust role-based privilege checks.",
    tags: ["React", "Node.js", "Tailwind CSS", "MySQL"],
    mockupType: "erp",
    role: "Backend & Lead Architect",
    longDescription: "A complex backend-driven commerce ERP and POS system that manages inventory across multiple store locations. Includes extensive logging, automatic billing generation, and staff access controls.",
    features: [
      "Role-based secure privilege authorization system",
      "Real-time automated stock status alerts",
      "Interactive daily financial transaction checkout spreadsheets",
      "Custom invoice pdf rendering and print-ready receipts"
    ],
    images: [
      "https://i.postimg.cc/qtLmqnbG/localhost-3000.png",
      "https://i.postimg.cc/yJPfx9Qf/localhost-3000-(1).png",
      "https://i.postimg.cc/Y43X0gnd/localhost-3000-(2).png",
      "https://i.postimg.cc/VSR7vMG9/localhost-3000-(3).png",
      "https://i.postimg.cc/f3KHyX2f/localhost-3000-(4).png",
      "https://i.postimg.cc/mcwdkMXN/localhost-3000-(5).png"
    ]
  },
  {
    id: "proj-2",
    fno: "F/09",
    title: "Banking Management System",
    description: "Secure financial virtual ledger, instant transfers simulation, active transaction audit trails, and bank clerk operator dashboard.",
    tags: ["React", "CSS", "Node.js", "MySQL"],
    mockupType: "banking",
    repoUrl: "https://github.com/yata13/Bank-system-",
    role: "Backend System Lead",
    longDescription: "A bank clerk portal designed for micro-finance ledgers. Engineered to track balances, audit instant transfers, and maintain immutable logs of transactions, ensuring complete transactional integrity.",
    features: [
      "Double-entry secure virtual ledger bookkeeping",
      "Live transaction logs with instantaneous audit search and filtering",
      "Manager verification request workflows for transfers exceeding caps",
      "Secure session handling and transaction protection locks"
    ],
    images: [
      "https://i.postimg.cc/2LYT84gr/localhost-5173-(4).png",
      "https://i.postimg.cc/YGYbHXD2/localhost-5173-(5).png",
      "https://i.postimg.cc/9RZJhxg3/localhost-5173-Employee-Dashboard.png",
      "https://i.postimg.cc/bDk3h6C4/localhost-5173-Employee-Login-(1).png"
    ]
  },
  {
    id: "proj-3",
    fno: "F/10",
    title: "Real-Time Chat App",
    description: "Low-latency communication platform featuring persistent instant messaging rooms, user online status indicators, and profile configuration.",
    tags: ["TypeScript", "Tailwind CSS", "MongoDB"],
    liveUrl: "https://chat-app13.netlify.app/",
    repoUrl: "https://github.com/yata13/chat_apps",
    mockupType: "chat",
    role: "Full-Stack System Engineer",
    longDescription: "A fast, fluid multi-room instant chat utility utilizing server-sent channels and direct state synchronization. Optimized for absolute minimal bundle size and ultra-low ping.",
    features: [
      "Instant live text delivery with Socket.IO channels",
      "Persistent user-created themed discussion rooms",
      "Custom profile avatar uploads with direct cloud integration",
      "Active indicator state and typing state animations"
    ],
    images: [
      "https://i.postimg.cc/B67060xq/chat-app13-netlify-app-(i-Phone-14-Pro-Max).png",
      "https://i.postimg.cc/766FjWjM/chat-app13-netlify-app-login(i-Phone-14-Pro-Max).png",
      "https://i.postimg.cc/k5XMXwkh/chat-app13-netlify-app-(i-Phone-14-Pro-Max)-(1).png",
      "https://i.postimg.cc/k4RmBHwt/chat-app13-netlify-app-chatdashbord(i-Phone-14-Pro-Max)-(1).png"
    ]
  },
  {
    id: "proj-bella-store",
    fno: "F/11",
    title: "Bella Fashion Store",
    description: "Timeless minimalist fashion e-commerce platform featuring sticky lookbook navigation, instant collection filtering, and custom social checkout.",
    tags: ["React", "Tailwind CSS", "E-commerce"],
    liveUrl: "https://bellafshion.netlify.app",
    repoUrl: "https://github.com/yata13/bella_fashion",
    mockupType: "fashion",
    role: "Full-Stack Developer",
    longDescription: "A boutique high-end clothing platform built for modern fashion aesthetics. It implements responsive touch navigation, instant tag-based filtering, responsive lookbook overlays, and a custom checkout system that seamlessly forwards verified telegram/whatsapp social handles for direct store orders.",
    features: [
      "Fluid cart status synchronization with LocalStorage",
      "Dynamic media carousels and smooth scroll lookbooks",
      "Custom direct-order checkouts with handle verification",
      "Fully optimized responsive navigation for ultimate thumb reach"
    ],
    images: [
      "https://i.postimg.cc/jj9hMnXQ/bellafshion-netlify-app-(3).png",
      "https://i.postimg.cc/Dz8z2SKd/bellafshion-netlify-app-(5).png",
      "https://i.postimg.cc/prxxnT3q/bellafshion-netlify-app-(6).png",
      "https://i.postimg.cc/bvj6Ptn4/bellafshion-netlify-app-(7).png"
    ]
  },
  {
    id: "proj-liyafetil",
    fno: "F/12",
    title: "Liya Habesha Fashion",
    description: "Luxury traditional clothing showcase displaying fine custom-tailored cultural Ethiopian garments with detailed fit catalogs and responsive animations.",
    tags: ["React", "Tailwind CSS", "Luxury", "E-commerce"],
    liveUrl: "https://liyafetil.netlify.app/",
    mockupType: "luxury",
    role: "Lead Developer & Cinematographer",
    longDescription: "An ultra-premium website presenting Habesha traditional wear. Styled with high-contrast luxury serif typography, rich negative space, and custom catalog viewing. The design is tuned to reflect cultural elegance with flawless page-load optimization.",
    features: [
      "High-fidelity product catalog with detailed zoom details",
      "Interactive traditional clothing customization request flow",
      "Elegant modern design showcasing fine fabric patterns with premium load states",
      "Responsive layouts built with tailwind container controls"
    ],
    images: [
      "https://i.postimg.cc/yxZMnSSp/liyafetil-netlify-app.png",
      "https://i.postimg.cc/ZKz24nNy/liyafetil-netlify-app-(1).png",
      "https://i.postimg.cc/K8v98M8x/liyafetil-netlify-app-(2).png",
      "https://i.postimg.cc/XqqJvLmq/liyafetil-netlify-app-(3).png"
    ]
  },
  {
    id: "proj-realestate",
    fno: "F/13",
    title: "Prime Real Estate Platform",
    description: "A sophisticated property discovery application featuring localized searching, interactive map integration, and virtual listings catalog.",
    tags: ["React", "Property Search"],
    liveUrl: "https://test-realstat.netlify.app",
    mockupType: "realestate",
    role: "Frontend Engineer",
    longDescription: "A real estate explorer designed to give users a high-speed search and discovery tool for high-end properties. Built with beautiful dynamic filtering for price, location, and property type.",
    features: [
      "Interactive map integration with customized map markers",
      "Instant on-the-fly client-side property list filters",
      "Detailed property detail card grids with high-density visual specifications",
      "Optimized media carousels for premium property architectural shots"
    ],
    images: [
      "https://i.postimg.cc/rygTn53w/test-realstat-netlify-app.png",
      "https://i.postimg.cc/R0c5ctKs/test-realstat-netlify-app-(1).png",
      "https://i.postimg.cc/XvWD6zBk/test-realstat-netlify-app-(2).png"
    ]
  }
];

export const GEAR_ITEMS: GearItem[] = [
  {
    category: "BODY",
    name: "Sony A7 IV",
    description: "33MP Full-Frame mirrorless capturing pristine low-light files, graded in S-Log3."
  },
  {
    category: "RIG",
    name: "DJI RS4 Combo",
    description: "Three-axis stabilized gimbal delivering rock-steady tracking and crane mimics."
  },
  {
    category: "GLASS",
    name: "Sigma 24-70mm f/2.8 DG DN",
    description: "Elite standard zoom lens offering edge-to-edge sharpness throughout the focal range."
  },
  {
    category: "LIGHT",
    name: "Amaran 200d LED + Softbox",
    description: "High-output daylight spotlight replicating natural lighting and modeling."
  }
];

export const STATS: Stat[] = [
  { value: 13, suffix: "", label: "Projects Built" },
  { value: 3, suffix: "yr", label: "Years Building" },
  { value: 5, suffix: "", label: "Live Demos" },
  { value: 2, suffix: "", label: "Languages: EN · አማ" }
];
