export type DoodleKey =
  | "poffli"
  | "mysigner"
  | "aichu"
  | "subtitle"
  | "mothli"
  | "goldengo"
  | "oopsfee"
  | "options"
  | "polymarket"
  | "greatwall"
  | "resume"
  | "chat";

export type Project = {
  slug: string;
  name: string;
  eyebrow: string;
  audience: string;
  description: string;
  moment: string;
  tags: string[];
  url: string;
  sourceUrl?: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  doodle: DoodleKey;
  color: "sun" | "bubble" | "mint" | "sky" | "tomato" | "lilac";
};

export const projects: Project[] = [
  {
    slug: "poffli",
    name: "Poffli",
    eyebrow: "Couple widgets / Flutter",
    audience: "For two people who leave each other little notes",
    description:
      "A shared drawing board for two. Draw a heart, add a sticker or leave a handwritten note, and your person can see it on their Home Screen widget.",
    moment:
      "Draw a sleepy sun and tap Update. They wake up to it on their Home Screen and draw a coffee cup beside it.",
    tags: ["Flutter", "WidgetKit", "ASP.NET Core", "OpenMLS"],
    url: "https://poffli.app",
    doodle: "poffli",
    color: "bubble",
  },
  {
    slug: "mothli",
    name: "Mothli",
    eyebrow: "EPUB reader / React + FastAPI",
    audience: "For readers picking up where they left off",
    description:
      "An EPUB reader with an AI companion that follows your bookmark. Ask about a character, untangle a relationship or catch up on the story using what you’ve read so far.",
    moment:
      "Halfway through a novel, a familiar name turns up. Ask “Where did we meet her?” and Mothli takes you back to the scene.",
    tags: ["React", "FastAPI", "PostgreSQL", "PWA"],
    url: "https://mothli.com",
    sourceUrl: "https://github.com/jouleka/mothli",
    doodle: "mothli",
    color: "lilac",
  },
  {
    slug: "mysigner",
    name: "MySigner",
    eyebrow: "Mobile delivery / Rails + Ruby",
    audience: "For mobile teams tired of release friction",
    description:
      "A Rails dashboard, API, and Ruby CLI that turn mobile signing and store delivery into one repeatable workflow—from certificates and profiles to TestFlight or Google Play.",
    moment:
      "Run mysigner ship testflight; the tool validates the build, matches signing assets, and drives the upload.",
    tags: ["Rails 8", "Hotwire", "PostgreSQL", "Ruby CLI"],
    url: "https://mysigner.dev",
    sourceUrl: "https://github.com/jouleka/my-signer",
    doodle: "mysigner",
    color: "sun",
  },
  {
    slug: "aichu",
    name: "Aichu",
    eyebrow: "Developer security / Rust",
    audience: "For developers using AI coding agents",
    description:
      "A local proxy that detects secret-shaped values in outbound prompts, swaps them for typed placeholders, then restores preserved values in streamed responses.",
    moment:
      "Paste a log containing a credential. The provider receives a placeholder; the original value stays on your machine.",
    tags: ["Rust", "MITM Proxy", "SSE", "Local first"],
    url: "https://github.com/jouleka/aichu",
    doodle: "aichu",
    color: "bubble",
  },
  {
    slug: "subtitle-fm",
    name: "Subtitle.fm",
    eyebrow: "Media platform / SvelteKit + Bun",
    audience: "For subtitle teams and communities",
    description:
      "An AI-assisted subtitle production platform with waveform timing, glossaries, realtime collaboration, reviews, GPU transcription, and a Stremio add-on.",
    moment:
      "Generate the first draft, tighten every cue against the waveform, review together, and publish from one workspace.",
    tags: ["SvelteKit", "Bun", "Python", "Yjs"],
    url: "https://github.com/jouleka/subtitle-fm",
    doodle: "subtitle",
    color: "mint",
  },
  {
    slug: "goldengo",
    name: "Goldengo",
    eyebrow: "Native iOS / Swift",
    audience: "For private, low-friction money tracking",
    description:
      "A native personal-finance app with local statement parsing, duplicate detection, budgets, goals, widgets, App Shortcuts, and optional private CloudKit sync.",
    moment:
      "Import a bank statement locally, resolve duplicates, then capture the next expense from Siri, the Action Button, or a widget.",
    tags: ["SwiftUI", "SwiftData", "CloudKit", "500+ tests"],
    url: "https://github.com/jouleka/goldengo",
    doodle: "goldengo",
    color: "sun",
  },
  {
    slug: "oopsfee",
    name: "OopsFee",
    eyebrow: "Accountability app / Expo",
    audience: "For promises that need consequences",
    description:
      "A cross-platform accountability product: make a promise, choose how it is verified, optionally put money at stake, and let the app manage reminders and outcomes.",
    moment:
      "Pick the promise, deadline, evidence, and verifier. Friends can sponsor, encourage, or roast you while your streak is on the line.",
    tags: ["React Native", "Expo", "Supabase", "Stripe"],
    url: "https://github.com/jouleka/Oops-fee",
    doodle: "oopsfee",
    color: "tomato",
  },
  {
    slug: "optionsbot",
    name: "OptionsBot",
    eyebrow: "Research system / Python",
    audience: "For a single operator on an IBKR paper account",
    description:
      "Options research, alerting, and opt-in execution with strategy scoring, deterministic gates, a durable broker ledger, and a persisted kill switch.",
    moment:
      "Scan the chain, rank a defined-risk setup, then reject or route it only after freshness, liquidity, sizing, heat, and paper-account checks.",
    tags: ["Python", "IBKR", "SQLite", "Paper only"],
    url: "https://github.com/jouleka/optionsbot",
    doodle: "options",
    color: "mint",
  },
  {
    slug: "polymarket-bot",
    name: "Polymarket Bot",
    eyebrow: "Market research / Python",
    audience: "For prediction-market strategy research",
    description:
      "A paper-only research lab where an agent can propose, but a separate execution and risk service owns validation, repricing, sizing, and simulated accounting.",
    moment:
      "The reasoning layer suggests a trade. The ERS independently reconstructs the evidence before the paper harness records anything.",
    tags: ["Python", "Risk Engine", "Agents", "Paper only"],
    url: "https://github.com/jouleka/polymarket-bot",
    doodle: "polymarket",
    color: "lilac",
  },
  {
    slug: "great-wall-of-ideas",
    name: "Great Wall of Ideas",
    eyebrow: "Community product / Next.js",
    audience: "For curious people with unfinished ideas",
    description:
      "A community wall for publishing ideas, discovering what is trending, discussing them in realtime, and branching someone else’s thought into a remix.",
    moment:
      "Post the rough version. Votes and comments surface what resonates; remixes show how one idea becomes a family of better ones.",
    tags: ["Next.js", "Supabase", "Realtime", "RLS"],
    url: "https://www.greatwallofideas.com",
    sourceUrl: "https://github.com/jouleka/great-wall-of-ideas",
    doodle: "greatwall",
    color: "bubble",
  },
  {
    slug: "resume-builder",
    name: "Resume Builder",
    eyebrow: "Document system / React",
    audience: "For developers who want a maintainable CV",
    description:
      "A typed, configurable resume system that separates personal data from presentation and produces a responsive, print-ready professional document.",
    moment:
      "Change one structured profile config and every experience, skill, project, and contact detail lands in the polished layout.",
    tags: ["React", "TypeScript", "Vite", "Print CSS"],
    url: "https://github.com/jouleka/cv-template",
    secondaryUrl: "/resume.pdf",
    secondaryLabel: "Open resume",
    doodle: "resume",
    color: "sky",
  },
  {
    slug: "chat-application",
    name: "Chat Application",
    eyebrow: "Realtime app / Angular",
    audience: "An early full-stack realtime product",
    description:
      "A WhatsApp-inspired Angular client with authentication, direct and group conversations, group discovery, favorites, emoji, and STOMP/SockJS messaging.",
    moment:
      "Register, find a group, and move between direct and group conversations while messages arrive over the realtime connection.",
    tags: ["Angular", "Material", "STOMP", "SockJS"],
    url: "https://github.com/jouleka/Chat-Application",
    doodle: "chat",
    color: "sun",
  },
];

export function projectPath(project: Project) {
  return `/work/${project.slug}`;
}
