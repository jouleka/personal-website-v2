import type { DoodleKey } from "./projects";

type CaseStudy = {
  subject: string;
  heading: string;
  problem: string;
  decision: string;
  implementation: string;
};

// Editorial copy stays out of the interactive homepage's client bundle.
export const studies: Record<DoodleKey, CaseStudy> = {
  poffli: {
    subject: "A shared drawing board for Home Screen widgets",
    heading: "When does a doodle become a message?",
    problem: "A half-drawn face looks very different from a finished one. I wanted two people to be able to work on the same little board, with room to erase something or change their mind before the other person sees it.",
    decision: "I gave publishing its own button. Drawing, arranging stickers and reopening the app all leave the work in a private draft. Tapping Update shares the board. The person receiving it can add their own drawing to the same picture.",
    implementation: "The editor lives in Flutter. On iPhone, a native WidgetKit extension brings the shared picture onto the Home Screen. The board can be updated before the operating system refreshes the widget, so those are two distinct moments in the experience.",
  },
  mothli: {
    subject: "A spoiler-free AI companion for EPUB readers",
    heading: "What can a reading companion know on page 80?",
    problem: "Returning to a novel after a week away, I might remember a character’s name and forget why anyone distrusts them. A search for the name can give away the ending in the first sentence.",
    decision: "I used the bookmark as a limit on the story evidence available to the companion. Character notes, relationships and events belong to the point in the book where the reader learns them. A later revelation stays out of an earlier conversation.",
    implementation: "The React reader keeps track of progress through the EPUB. The FastAPI service uses that reading position to select relevant material for a question or a story-so-far recap. A reader can revisit a scene and ask what they were supposed to understand at that point.",
  },
  mysigner: {
    subject: "Mobile code signing and store delivery",
    heading: "What has to line up before a build can ship?",
    problem: "A successful build can still stall at release time. The signing identity, provisioning profile, application identifier and destination all need to agree. Working through that checklist by hand makes the same mistakes possible on every release.",
    decision: "I built a Ruby CLI around the release steps so a developer can use the same workflow at a terminal and in CI. The Rails dashboard and API manage the signing assets and store integrations used by that workflow.",
    implementation: "For a TestFlight delivery, the CLI checks the build and matches the signing assets before driving the upload. Android delivery uses Google Play’s publishing API. This gives each store its own integration while keeping the developer’s starting point familiar.",
  },
  aichu: {
    subject: "A local Rust proxy for AI coding tools",
    heading: "How do you redact a log and keep it useful?",
    problem: "A debugging prompt can contain a credential embedded in an otherwise useful error message. Erasing the whole line loses context. Replacing the same value inconsistently makes the conversation hard to follow.",
    decision: "I put the substitution on the developer’s machine. Aichu detects supported secret patterns and replaces matching values with typed placeholders before the request leaves the proxy. The map back to the original values lives in memory.",
    implementation: "If a model echoes one of those placeholders in a streamed response, the proxy can restore the corresponding value locally. The offline scanner uses the same detection logic, so a developer can inspect a file without sending a request to a model.",
  },
  subtitle: {
    subject: "A collaborative subtitle editor with waveform timing",
    heading: "How do subtitlers share the same cut?",
    problem: "A transcript can have the right words and still make a poor subtitle. Someone has to listen for the start of a line, decide where the cue should end and keep a character’s terminology consistent across the episode.",
    decision: "I brought the draft, waveform, glossary and review tools into one browser editor. The transcription pipeline produces a starting point. Editors can adjust individual cues against the audio and flag a line that needs another pair of ears.",
    implementation: "The SvelteKit editor uses Yjs for shared editing. Snapshots and review flags let contributors return to a version or an unresolved cue. Publishing is a separate step, so the team can decide which version reaches viewers.",
  },
  goldengo: {
    subject: "Local bank statement import on iOS",
    heading: "What happens when you import the same statement twice?",
    problem: "It is easy to record a coffee from a widget and then see the same purchase on a statement days later. If both become expenses, the monthly totals are already wrong.",
    decision: "I built a local import flow for CSV and PDF statements with duplicate detection. Expense capture and statement import feed the same money-tracking app, while the statement can be processed on the device.",
    implementation: "Swift packages hold the business logic used by the native app. The widget and App Shortcuts give small purchases a short path in. Optional private CloudKit sync lets the app also serve someone who wants their records on more than one device.",
  },
  oopsfee: {
    subject: "An accountability app with evidence and verification",
    heading: "Who decides whether a promise was kept?",
    problem: "A streak records that someone tapped a button. A promise between friends has more details. What counts as finishing, when is it due, and who gets to judge the evidence?",
    decision: "I made those choices part of creating the promise. A person picks a deadline and a verification method up front. The app supports self-verification and a friend or partner reviewing evidence, so different promises can have different rules.",
    implementation: "The Expo client handles reminders and evidence capture. Supabase supplies authentication, storage and realtime updates for the people involved. The repository also includes optional stake and payout integrations under development.",
  },
  options: {
    subject: "An IBKR paper-trading research system",
    heading: "What should a paper-trading tool remember after a restart?",
    problem: "A scanner can rank an options setup and then lose track of what happened after an order was proposed. A restarted process also needs to know whether the operator deliberately stopped execution.",
    decision: "I kept strategy scoring separate from order checks. Quote freshness, liquidity and position limits are evaluated before an eligible setup can move forward. Execution is opt-in and restricted to paper accounts.",
    implementation: "A durable ledger records broker orders, fills and positions for reconciliation after a restart. The kill switch is persisted too, so restarting the tool preserves the operator’s stop decision.",
  },
  polymarket: {
    subject: "A paper-only prediction market research lab",
    heading: "How do you test an agent’s trade proposal?",
    problem: "A plausible explanation can accompany a stale price. To study a proposed trade, I wanted to know what evidence existed at the time, which checks it passed and what happened when the market resolved.",
    decision: "I limited the reasoning agent to proposing trades. A separate execution and risk service reconstructs the evidence, checks the current price and applies sizing limits before the paper harness can record a simulated fill.",
    implementation: "Market observations, news and resolution updates feed the research system. Following a proposal through simulated execution and settlement makes it possible to inspect the decision afterwards. The project operates entirely with paper positions.",
  },
  greatwall: {
    subject: "A community platform for remixing ideas",
    heading: "How do you give a remix a history?",
    problem: "An interesting suggestion often ends up halfway down a comment thread. It deserves space to develop, and the person who started the discussion deserves a visible connection to what grew from it.",
    decision: "I made a remix a new idea with a link to its origin. Readers can follow the branch back, while the new post gets its own discussion, tags and votes.",
    implementation: "The Next.js wall supports browsing by category, search and trending activity. Supabase powers the discussions and realtime updates. A reader can discover a rough idea, talk it through and then publish a different take without overwriting the original.",
  },
  resume: {
    subject: "A configurable React résumé with a print layout",
    heading: "Can one CV work on a phone and on paper?",
    problem: "Updating a job description in one document is easy. Keeping a second layout in sync for the web or a recruiter’s PDF is where small inconsistencies creep in.",
    decision: "I separated the profile data from the React components. Experience, skills, education and contact details are defined in a typed configuration. The template decides how each section is presented.",
    implementation: "Responsive styles handle the browser layout and print styles handle the document layout. A developer can replace the profile configuration with their own details and keep the same rendering and export workflow.",
  },
  chat: {
    subject: "Realtime direct and group chat with Angular",
    heading: "How does a message find the right conversation?",
    problem: "My university chat project had to handle more than two people in one window. A user could find a group, open a direct conversation and switch back while new messages were arriving.",
    decision: "I used Angular services for the conversation and messaging flows, with STOMP over SockJS for realtime delivery. The client can work with room history and also receive incoming messages over an open connection.",
    implementation: "Angular Material supplies the conversation screens and group dialogs. The Java backend has separate services for users, rooms and messages. Together they support registering, finding groups and exchanging messages in direct or group conversations.",
  },
};
