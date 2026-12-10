export const PANGASINAN_LGUS = [
  "Pangasinan Province (Provincial / Remote)",
  "City of Alaminos",
  "City of Dagupan",
  "City of San Carlos",
  "City of Urdaneta",
  "Agno",
  "Aguilar",
  "Alcala",
  "Anda",
  "Asingan",
  "Balungao",
  "Bani",
  "Basista",
  "Bautista",
  "Bayambang",
  "Binalonan",
  "Binmaley",
  "Bolinao",
  "Bugallon",
  "Burgos",
  "Calasiao",
  "Dasol",
  "Infanta",
  "Labrador",
  "Laoac",
  "Lingayen",
  "Mabini",
  "Malasiqui",
  "Manaoag",
  "Mangaldan",
  "Mangatarem",
  "Mapandan",
  "Natividad",
  "Pozorrubio",
  "Rosales",
  "San Fabian",
  "San Jacinto",
  "San Manuel",
  "San Nicolas",
  "San Quintin",
  "Santa Barbara",
  "Santa Maria",
  "Santo Tomas",
  "Sison",
  "Sual",
  "Tayug",
  "Umingan",
  "Urbiztondo",
  "Villasis",
] as const;

export interface RoleCatalogItem {
  id: string;
  title: string;
  commitment: string;
  description: string;
  skills: string[];
  actionLabel: string;
  actionHref: string;
  external: boolean;
}

export const PANGASINAN_ROLES: RoleCatalogItem[] = [
  {
    id: "frontend",
    title: "Frontend Developer",
    commitment: "4–8 hrs/week",
    description:
      "Build fast, accessible civic pages and mobile-first data explorers for Pangasinan residents.",
    skills: ["TypeScript", "Next.js", "HTML/CSS", "Accessibility"],
    actionLabel: "See open issues",
    actionHref: "https://github.com/jadolation/betterPangasinan/issues",
    external: true,
  },
  {
    id: "backend",
    title: "Backend & Workers Developer",
    commitment: "4–8 hrs/week",
    description:
      "Maintain Cloudflare Workers APIs, D1 schemas, and reliable public data endpoints.",
    skills: ["TypeScript", "Cloudflare Workers", "SQLite / D1", "APIs"],
    actionLabel: "See open issues",
    actionHref: "https://github.com/jadolation/betterPangasinan/issues",
    external: true,
  },
  {
    id: "data",
    title: "Data Engineer",
    commitment: "4–6 hrs/week",
    description:
      "Structure provincial and municipal budgets, procurement records, and LGU datasets into clean JSON.",
    skills: ["Python", "Data Cleaning", "JSON Schema", "SQL"],
    actionLabel: "See open issues",
    actionHref: "https://github.com/jadolation/betterPangasinan/issues",
    external: true,
  },
  {
    id: "researcher",
    title: "LGU & Budget Researcher",
    commitment: "3–5 hrs/week",
    description:
      "Verify primary provincial ordinances, Full Disclosure Policy documents, and Sangguniang Panlalawigan records.",
    skills: ["Source Verification", "Public Budgets", "Writing", "Fact-checking"],
    actionLabel: "Join on Discord",
    actionHref: "https://discord.gg/g2gkaVBzb",
    external: true,
  },
  {
    id: "designer",
    title: "Civic UI/UX Designer",
    commitment: "3–5 hrs/week",
    description:
      "Turn dense government tables and PDFs into clear, readable visual layouts for everyday Pangasinenses.",
    skills: ["UI Design", "Information Design", "Figma", "Mobile UX"],
    actionLabel: "Join on Discord",
    actionHref: "https://discord.gg/g2gkaVBzb",
    external: true,
  },
  {
    id: "localizer",
    title: "Pangasinan & Ilocano Localizer",
    commitment: "2–4 hrs/week",
    description:
      "Translate civic guides, public service summaries, and portal labels into Pangasinan and Ilocano.",
    skills: ["Pangasinan", "Ilocano", "Plain Language", "Editing"],
    actionLabel: "Join on Discord",
    actionHref: "https://discord.gg/g2gkaVBzb",
    external: true,
  },
  {
    id: "organizer",
    title: "Campus & Community Organizer",
    commitment: "2–4 hrs/week",
    description:
      "Coordinate meetups, adopt-an-LGU sprints, and partnerships across Dagupan, Lingayen, Urdaneta, and campuses.",
    skills: ["Community Building", "Events", "Outreach", "Partnerships"],
    actionLabel: "Join on Discord",
    actionHref: "https://discord.gg/g2gkaVBzb",
    external: true,
  },
  {
    id: "educator",
    title: "Educator & Digital Literacy Trainer",
    commitment: "2–4 hrs/week",
    description:
      "Host workshops showing Pangasinan students, youth orgs, and barangays how to read public records.",
    skills: ["Teaching", "Workshops", "Civic Literacy", "Facilitation"],
    actionLabel: "Join on Discord",
    actionHref: "https://discord.gg/g2gkaVBzb",
    external: true,
  },
  {
    id: "policy",
    title: "FOI & Data Privacy Advisor",
    commitment: "2–3 hrs/week",
    description:
      "Guide Freedom of Information requests, Data Privacy Act compliance, and responsible public-record publishing.",
    skills: ["FOI", "Data Privacy Act", "Local Governance", "Policy"],
    actionLabel: "Join on Discord",
    actionHref: "https://discord.gg/g2gkaVBzb",
    external: true,
  },
];

export const SEED_PROJECTS = [
  {
    id: "proj_pangasinan_portal",
    slug: "betterpangasinan-org",
    name: "Pangasinan Province Portal",
    category: "lgu_portal" as const,
    municipality: "Pangasinan Province",
    url: "https://www.betterpangasinan.org",
    repoUrl: "https://github.com/jadolation/betterPangasinan",
    summary:
      "Provincial civic transparency portal covering all 44 municipalities, 4 cities, provincial budgets, legislation, and public services.",
    maintainersJson: JSON.stringify([{ name: "jadolation", handle: "@jadolation" }]),
    status: "live" as const,
  },
  {
    id: "proj_alaminos",
    slug: "betteralaminoscity-org",
    name: "Better Alaminos City",
    category: "lgu_portal" as const,
    municipality: "City of Alaminos",
    url: "https://betteralaminoscity.org",
    repoUrl: null,
    summary:
      "Independent civic portal making Alaminos City public records, ordinances, and LGU information easier to explore.",
    maintainersJson: JSON.stringify([{ name: "ljsalcedo-dev", handle: "@ljsalcedo-dev" }]),
    status: "live" as const,
  },
  {
    id: "proj_alcala",
    slug: "betteralcala-org",
    name: "Better Alcala",
    category: "lgu_portal" as const,
    municipality: "Alcala",
    url: "https://betteralcala.org",
    repoUrl: null,
    summary:
      "Community-maintained municipal transparency portal for Alcala, Pangasinan.",
    maintainersJson: JSON.stringify([{ name: "melmarj0nes23", handle: "@melmarj0nes23" }]),
    status: "live" as const,
  },
  {
    id: "proj_mapandan",
    slug: "bettermapandan-org",
    name: "Better Mapandan",
    category: "lgu_portal" as const,
    municipality: "Mapandan",
    url: "https://bettermapandan.org",
    repoUrl: null,
    summary:
      "Local civic records and transparency portal maintained by Mapandan volunteers.",
    maintainersJson: JSON.stringify([{ name: "JG", handle: "Mapandan Maintainers" }]),
    status: "live" as const,
  },
  {
    id: "proj_rosales",
    slug: "betterrosales-org",
    name: "Better Rosales",
    category: "lgu_portal" as const,
    municipality: "Rosales",
    url: "https://betterrosales.org",
    repoUrl: null,
    summary:
      "Independent municipal portal organizing Rosales public documents and local updates.",
    maintainersJson: JSON.stringify([{ name: "Xerman09", handle: "@Xerman09" }]),
    status: "live" as const,
  },
  {
    id: "proj_sancarlos",
    slug: "bettersancarlos",
    name: "Better San Carlos City",
    category: "lgu_portal" as const,
    municipality: "City of San Carlos",
    url: "https://bettersancarlos.vercel.app",
    repoUrl: null,
    summary:
      "Community-led civic portal for San Carlos City, Pangasinan.",
    maintainersJson: JSON.stringify([{ name: "edisonmalasan", handle: "@edisonmalasan" }]),
    status: "live" as const,
  },
  {
    id: "proj_mail_bp",
    slug: "mail-betterpangasinan-org",
    name: "Better Pangasinan Mail",
    category: "civic_tool" as const,
    municipality: "Pangasinan Province",
    url: "https://mail.betterpangasinan.org",
    repoUrl: "https://github.com/Gabaypages/mail",
    summary:
      "Shared civic webmail connecting support, partnerships, and website correction reports for the Pangasinan chapter.",
    maintainersJson: JSON.stringify([{ name: "melmarj0nes23", handle: "@melmarj0nes23" }]),
    status: "live" as const,
  },
];

export const OPEN_PANGASINAN_LGUS = [
  { name: "City of Dagupan", district: "4th District", priority: "High" },
  { name: "Lingayen", district: "2nd District (Provincial Capital)", priority: "High" },
  { name: "City of Urdaneta", district: "5th District", priority: "High" },
  { name: "Calasiao", district: "3rd District", priority: "Open" },
  { name: "Mangaldan", district: "4th District", priority: "Open" },
  { name: "Bayambang", district: "3rd District", priority: "Open" },
  { name: "Binmaley", district: "2nd District", priority: "Open" },
  { name: "Bolinao", district: "1st District", priority: "Open" },
  { name: "Malasiqui", district: "3rd District", priority: "Open" },
  { name: "Tayug", district: "6th District", priority: "Open" },
] as const;

export const SEED_OPPORTUNITIES = [
  {
    id: "opp_seed_1",
    title: "Adopt & Maintain Better Dagupan City Portal",
    callType: "volunteer" as const,
    municipality: "City of Dagupan",
    roleTag: "Frontend Developer",
    commitment: "3–5 hrs/week",
    description:
      "Looking for 1–2 Dagupan-based or Pangasinan developers and researchers to launch and keep Better Dagupan City updated with verified ordinances and budget records.",
    skillsJson: JSON.stringify(["HTML/CSS", "TypeScript", "Public Records"]),
    projectSlug: "betterpangasinan-org",
    contactEmail: "support@betterpangasinan.org",
    status: "open" as const,
  },
  {
    id: "opp_seed_2",
    title: "Pangasinan & Ilocano Civic Glossary Translation",
    callType: "good_first_task" as const,
    municipality: "Pangasinan Province (Provincial / Remote)",
    roleTag: "Pangasinan & Ilocano Localizer",
    commitment: "2–3 hrs/week",
    description:
      "Help translate key civic budget terms, LGU service summaries, and navigation labels into natural Pangasinan and Ilocano.",
    skillsJson: JSON.stringify(["Pangasinan", "Ilocano", "Plain Language"]),
    projectSlug: "betterpangasinan-org",
    contactEmail: "support@betterpangasinan.org",
    status: "open" as const,
  },
  {
    id: "opp_seed_3",
    title: "Venue Partner for Pangasinan Civic Tech Meetup (Dagupan / Lingayen)",
    callType: "venue_resource" as const,
    municipality: "Lingayen",
    roleTag: "Campus & Community Organizer",
    commitment: "Weekend session",
    description:
      "Seeking a university room, co-working space, or community hall in Lingayen or Dagupan with Wi-Fi and projector for a half-day Pangasinan open-data build sprint.",
    skillsJson: JSON.stringify(["Venue", "Wi-Fi", "Community Meetup"]),
    projectSlug: "betterpangasinan-org",
    contactEmail: "partnerships@betterpangasinan.org",
    status: "open" as const,
  },
];
