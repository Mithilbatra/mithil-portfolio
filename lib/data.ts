/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENT — single source of truth for the whole site.
 *  Edit anything here; the UI updates automatically.
 * ─────────────────────────────────────────────────────────────
 */

export const PROFILE = {
  name: "Mithil Batra",
  site: "https://www.mithil.me",
  handle: "mithil_batra",
  role: "Software Engineer",
  focus: ["AI / ML", "Backend & Systems", "Full-Stack"],
  location: "NIT Delhi",
  status: "Available — SWE / New Grad 2027",
  tagline: "I build systems — then I figure out why they break, and make them better.",
  blurb:
    "Final-year Computer Science student at NIT Delhi. I interned at HSBC in summer 2026 and have six merged open-source pull requests. I like the unglamorous parts of engineering: making services talk to each other, keeping ML honest, and turning a broken thing into a reliable one.",

  // Contact — verified from resume
  email: "mithil.batra05@gmail.com",

  // Profiles
  github: "https://github.com/mithilbatra",
  linkedin: "https://www.linkedin.com/in/mithilbatra",
  leetcode: "https://leetcode.com/u/mithilbatra",
  codeforces: "https://codeforces.com/profile/MithilBatra",

  resumePath: "/resume.pdf",
};

/* ── Log levels — the severity language used across the whole site ── */
export type Level = "DEBUG" | "INFO" | "WARN" | "ERROR" | "CRIT";

export const LEVELS: Record<
  Level,
  { label: string; emoji: string; color: string; desc: string }
> = {
  DEBUG: { label: "DEBUG", emoji: "🔵", color: "var(--info)", desc: "trace / detail" },
  INFO: { label: "INFO", emoji: "🟢", color: "var(--ok)", desc: "healthy signal" },
  WARN: { label: "WARN", emoji: "🟡", color: "var(--warn)", desc: "needs attention" },
  ERROR: { label: "ERROR", emoji: "🔴", color: "var(--crit)", desc: "something broke" },
  CRIT: { label: "CRIT", emoji: "🚨", color: "var(--crit-bright)", desc: "top priority" },
};

export type CaseStatus = "LIVE" | "SHIPPED" | "PROTOTYPE" | "RESEARCH";

export interface CaseFile {
  id: string; // "001", from its position in the list
  slug: string;
  title: string;
  subtitle: string;
  kind: "Backend" | "AI & ML" | "Mobile" | "Web" | "Research";
  status: CaseStatus;
  severity: 1 | 2 | 3; // drives the page severity colour; SEV-1 = most critical
  symptom: string; // one-line, log-style, used by the console
  timeline: string;
  team?: string; // left out when the site shouldn't guess
  stack: string[];
  problem: string;
  approach: string;
  features?: { title: string; body: string }[]; // what it does
  architecture: string[];
  hardPart: string;
  learned: string;
  note?: string; // optional flavour line
  evidence?: { src: string; w: number; h: number; caption: string }; // screenshot in public/evidence/
  role?: string; // what I personally did
  result?: string; // one-line headline, shown on the card
  evaluation?: {
    metric: string; // what the number means
    method: string; // how it was measured
    baseline: string;
    rows: { season: string; races: number; model: number; baseline: number }[]; // % values
    verdict: string;
    source: string; // model version + where the numbers come from
  };
  limitations?: string;
  demoNote?: string; // how to reach the live demo, and its caveats
  links: { source?: string; live?: string };
}

/** In display order: the home page shows the first six, /projects shows all of them. */
const CASES: Omit<CaseFile, "id">[] = [
  {
    slug: "algoforge",
    title: "AlgoForge",
    subtitle: "Coding practice and timed assessments, judged in a sandbox",
    kind: "Backend",
    status: "SHIPPED",
    severity: 1,
    symptom: "every submission is a stranger's program asking to run on my machine",
    evidence: { src: "/evidence/algoforge.webp", w: 1440, h: 900, caption: "practice workspace · an original problem" },
    result: "114 backend tests, with integration tests against a real PostgreSQL",
    timeline: "Oct – Dec 2026",
    team: "Solo",
    stack: ["Java", "Spring Boot", "PostgreSQL", "Docker", "Next.js", "React", "TypeScript", "Testcontainers"],
    problem:
      "Practice sites tell you whether an answer passed, but not why you keep failing one kind of problem. And building a judge of your own means running code you didn't write, which is an easy way to lose a server.",
    approach:
      "I split the system in two. The API never runs user code. A separate worker takes each submission, runs it in a throwaway container, and turns the result into a verdict, a report and evidence about which concepts you can really use.",
    features: [
      { title: "Sandboxed judge", body: "Compiles and runs each submission, with a verdict per test, real run time and peak memory." },
      { title: "Timed assessments", body: "Server-side clock, partial credit, hidden tests, and a report on where the time went." },
      { title: "Debugging rounds", body: "Hands you working programs with bugs planted in them. Every round plants different ones." },
      { title: "Learning map", body: "22 linked concepts, updated only by judged submissions, that decide what to practise next." },
    ],
    architecture: [
      "The API stores the submission and a job row in PostgreSQL",
      "A worker claims the job with FOR UPDATE SKIP LOCKED, so two workers never take the same one",
      "The code runs in a new container: no network, read-only files, no privileges, and caps on memory, CPU and process count",
      "A small runner inside enforces the time limit, measures memory and kills anything left running",
      "The worker writes the verdict, the report and the learning evidence back to PostgreSQL",
    ],
    hardPart:
      "Making hostile code boring. A submission can fork forever, eat all the memory, flood the output, leave processes behind or call the network. I tested each of those against the sandbox, and the time limit is enforced both inside and outside the container.",
    learned:
      "PostgreSQL was enough of a queue. SKIP LOCKED gave me safe job claiming without adding Redis, which is one less service to run and keep in sync.",
    limitations:
      "It isn't hosted publicly. The worker needs access to Docker, so a real deployment should give it a machine of its own. The optional AI features haven't been checked against the live providers yet.",
    links: { source: "https://github.com/Mithilbatra/AlgoForge" },
  },
  {
    slug: "pit-wall",
    title: "Pit Wall",
    subtitle: "F1 Podium Prediction & Analytics Dashboard",
    kind: "AI & ML",
    status: "LIVE",
    severity: 2,
    symptom: "podium predictions looked great — because the model was cheating on time",
    evidence: {
      src: "/evidence/pit-wall.jpg", w: 1440, h: 900,
      caption: "2026 season, through round 17",
    },
    role: "Solo — designed the feature pipeline, trained and evaluated the models, built the dashboard and deployed it with Docker on a cloud VM.",
    result: "Walk-forward backtests: 75.0% top-3 hit-rate in 2025 — level with the pick-the-top-3-qualifiers baseline, not above it",
    evaluation: {
      metric: "Top-3 hit-rate — the average share of each race's real podium that appears in the model's three picks.",
      method: "Walk-forward: before every race the model is retrained on earlier races only, then scored on that race.",
      baseline: "pick the three fastest qualifiers",
      rows: [
        { season: "2024", races: 20, model: 60.0, baseline: 63.3 },
        { season: "2025", races: 24, model: 75.0, baseline: 75.0 },
        { season: "2026", races: 23, model: 56.5, baseline: 56.5 },
      ],
      verdict: "It matches the baseline in 2025 and 2026 and trails it by 3.3 points in 2024 — it doesn't beat the qualifying grid yet.",
      source:
        "Random-forest model · walk-forward runs on the deployed app (/api/backtest): 29 Nov 2026 for 2024 and 2025, 21 Dec 2026 for the full 2026 season. The repo README's ~74% (2025) and ~63% (2024) come from an earlier run on 8 Aug 2026 (73.6% and 61.7%). A 6-race holdout isn't reported: the training script picks its 'best model' on those same races.",
    },
    demoNote:
      "The live app is served over plain HTTP from a small VM, so browsers that enforce HTTPS-only may block it. The screenshot and race data above are relayed over HTTPS.",
    timeline: "2026",
    team: "Solo",
    stack: ["Python", "Flask", "scikit-learn", "Pandas", "FastF1", "Docker", "REST APIs"],
    problem:
      "From the outside a Formula 1 race looks like chaos. Can live timing and telemetry actually predict who finishes on the podium — without quietly fooling yourself with data leakage?",
    approach:
      "Pull live timing and telemetry through FastF1, engineer features from it, then train and compare tree-based models — judged by an honest top-3 hit-rate rather than a flattering accuracy score.",
    architecture: [
      "FastF1 ingestion pulls live timing + telemetry per session",
      "Leakage-safe feature pipeline: strictly time-ordered splits + walk-forward season backtesting",
      "Random Forest vs. gradient-boosting models, compared on top-3 hit-rate",
      "Flask REST API + dashboard, containerized with Docker on a public cloud VM",
      "Automated race-data fetching and model retraining",
    ],
    hardPart:
      "Data leakage. Naive random splits let information from the future bleed into training and inflate the score. The fix was strict time-ordering and walk-forward backtesting across seasons — so every prediction is made only from the past.",
    learned:
      "An honest metric beats an impressive one. Top-3 hit-rate under walk-forward validation tells the truth; a shuffled split just tells you what you want to hear.",
    links: {
      source: "https://github.com/Mithilbatra/F1_ML_project",
      live: "http://mithil-f1-pitwall.duckdns.org",
    },
  },
  {
    slug: "twistlab",
    title: "TwistLab",
    subtitle: "Seventeen twisty puzzles in 3D, in the browser",
    kind: "Web",
    status: "LIVE",
    severity: 3,
    symptom: "a cube that drifts by a rounding error is no longer a cube",
    evidence: { src: "/evidence/twistlab.webp", w: 1440, h: 900, caption: "algorithm lab · halfway through a T perm" },
    result: "Every WCA puzzle, from the 2×2 to Rubik's Clock, playable with nothing to install",
    timeline: "Nov 2026",
    team: "Solo",
    stack: ["TypeScript", "React", "three.js", "Zustand", "Tailwind CSS", "Vite", "Vitest", "Playwright"],
    problem:
      "I wanted one place to try puzzles beyond the 3×3, and a simulator where fast input never leaves the picture and the puzzle disagreeing.",
    approach:
      "Describe each puzzle by its geometry and let an engine work out the pieces. The engine is plain TypeScript with no rendering in it: it updates the exact state first, and the 3D view only draws what already happened.",
    features: [
      { title: "17 puzzles", body: "2×2 to 7×7, Pyraminx, Skewb, Megaminx, Square-1, Clock, two corner-turners and four shape mods." },
      { title: "Algorithm lab", body: "61 checked 3×3 algorithms you can play, pause and step through." },
      { title: "Lessons", body: "A seven-step beginner's course for the 3×3." },
      { title: "Timer", body: "Scrambles for every puzzle, with solve history and statistics kept in your browser." },
    ],
    architecture: [
      "Keyboard, drag and typed notation all go through one store",
      "The store applies the move to the engine at once, with no floating point in the state",
      "The move is queued for the renderer, which draws every frame between two exact states",
      "Pieces come from cutting a solid with planes: a Megaminx's 62 pieces are twelve cuts of a dodecahedron",
      "CI runs the unit tests on every push before it deploys to GitHub Pages",
    ],
    hardPart:
      "Proving the engine right, not just good-looking. The tests check it against known maths: a brute-force search finds exactly the Pyraminx's 11,520 edge arrangements and the Square-1's 170 shapes.",
    learned:
      "Keep the state exact and let the picture follow. A cube after a million moves is as correct as after one, and undo in the middle of a turn just works.",
    limitations:
      "Scrambles use random moves, not the random-state scrambles used in competitions, except on the Clock. The lessons and the algorithm lab cover the 3×3 only.",
    links: { source: "https://github.com/Mithilbatra/TwistLab", live: "https://mithilbatra.github.io/TwistLab/" },
  },
  {
    slug: "canonical-profile-transformer",
    title: "Canonical Profile Transformer",
    subtitle: "Turns messy candidate data into one profile you can trace",
    kind: "Backend",
    status: "SHIPPED",
    severity: 2,
    symptom: "four sources describe one person in four different ways",
    evidence: { src: "/evidence/canonical-profile-transformer.webp", w: 1280, h: 764, caption: "sample data · every value shows its source and confidence" },
    result: "70 tests, plus a labelled benchmark that currently passes 20 of 20 checks",
    timeline: "Jun – Nov 2026",
    team: "Solo",
    stack: ["Node.js", "Express", "SQLite", "React", "Docker", "GitHub Actions"],
    problem:
      "A recruiter's spreadsheet, an applicant-tracking export, a résumé and a GitHub profile rarely agree on a phone format, a job title or even a name. Merge them carelessly and you get a confident record that is wrong.",
    approach:
      "One rule drives the design: wrong but confident is worse than empty. Every value keeps its source and a confidence score, and anything unknown stays empty instead of being guessed.",
    features: [
      { title: "Seven kinds of input", body: "CSV, ATS exports, PDF and Word résumés, GitHub, LinkedIn data, notes and photographed résumés." },
      { title: "Careful matching", body: "People merge on an email, phone or profile link. A name alone never merges two people." },
      { title: "Explainable ranking", body: "Ranks candidates against a job description and itemises every part of the score." },
      { title: "Teams and roles", body: "Separate organisations, three roles, an audit log and optional identity-hidden screening." },
    ],
    architecture: [
      "Detect what each source is, then extract the same kind of observation from all of them",
      "Normalise values: phones, dates, countries and skill names. A cleaner returns a clean value or nothing",
      "Group observations into people with union-find on strong keys, with fuzzy name matching only when something else agrees",
      "Pick each winning value by source reliability, and raise confidence when sources agree",
      "Shape the output with a config file, so a new format needs no code change",
    ],
    hardPart:
      "Deciding when two records are the same person. Spelling drift such as \"Jordan\" and \"Jordn\" should merge, but only when a company or city backs it up, and a conflicting email or phone always blocks it.",
    learned:
      "Measure the fuzzy parts. A small labelled benchmark runs in CI and fails the build when accuracy drops, so I can tune a threshold without guessing what it broke.",
    limitations:
      "Phone numbers without a country code are assumed to be from the US. The benchmark is small, so 20 of 20 shows nothing has regressed, not that it is perfect.",
    links: { source: "https://github.com/Mithilbatra/CanonicalProfileTransformer" },
  },
  {
    slug: "sentrix",
    title: "SentriX",
    subtitle: "Real-time UPI fraud detection, including fraud rings",
    kind: "AI & ML",
    status: "SHIPPED",
    severity: 1,
    symptom: "every payment looks normal; only the pattern across accounts gives it away",
    evidence: { src: "/evidence/sentrix.webp", w: 1440, h: 1065, caption: "live dashboard · a detected five-account ring" },
    result: "On simulated payments: 98.4% precision, 94.3% recall, scored about 4 seconds after each payment",
    timeline: "Nov 2026",
    team: "Team of 4",
    stack: ["Python", "Apache Kafka", "Apache Spark", "HBase", "HDFS", "GraphFrames", "FastAPI", "Docker"],
    problem:
      "Checking one payment at a time catches a stolen phone. It misses organised fraud, where money moves in a loop between accounts or one \"mule\" collects from many victims, and each payment looks ordinary on its own.",
    approach:
      "Our Big Data course project runs two paths. A streaming path scores each payment from the payer's recent behaviour, and a batch path builds a graph of who paid whom and looks for loops and mules.",
    features: [
      { title: "Live scoring", body: "Six behaviour features per payment, scored by a random forest in two-second batches." },
      { title: "Ring detection", body: "Finds groups of accounts where money can flow all the way round and back." },
      { title: "Mule detection", body: "Finds accounts that collect from many payers and forward most of it." },
      { title: "Reasons, not just alerts", body: "The dashboard says why each alert fired and draws every detected ring." },
    ],
    architecture: [
      "Payments arrive in Kafka, keyed by payer so each account's payments stay in order",
      "Spark Structured Streaming reads the payer's profile from HBase and computes the features",
      "A random forest trained with Spark MLlib scores the payment, and alerts go back to HBase",
      "A GraphFrames job reads the archive in HDFS and finds rings and mules",
      "A FastAPI dashboard shows the live feed, the alerts and the graphs",
    ],
    hardPart:
      "Getting five distributed systems to agree. The subtlest bug wiped the detected rings after a pause: the job looked at the last 24 hours, found almost nothing and cleared the table. It now writes new results first and keeps the old ones when a run finds nothing.",
    learned:
      "Use one feature function for training and live scoring. That removed a whole class of bugs where the model sees slightly different numbers in production than it was trained on.",
    limitations:
      "The data is simulated, because real UPI records aren't available to students, so real accuracy would be lower. The three-machine setup was tested as three Docker engines on one computer, not on three physical PCs.",
    links: { source: "https://github.com/Mithilbatra/SentriX" },
  },
  {
    slug: "resolvr",
    title: "Resolvr",
    subtitle: "Mobile Issue Tracker & Incident Escalation",
    kind: "Mobile",
    status: "SHIPPED",
    severity: 1,
    symptom: "a service breaks and the signal is scattered — nobody owns the page",
    result: "Incidents nobody acknowledges escalate after 5 minutes. Try it in your browser, no app needed",
    timeline: "2026",
    evidence: { src: "/evidence/resolvr.webp", w: 1020, h: 637, caption: "the in-browser replica, after nobody acknowledged" },
    stack: ["React Native", "Expo", "Node.js", "Express", "MongoDB", "Socket.IO", "Firebase (FCM)"],
    note: "This site is styled like an incident dashboard. Resolvr is the real one.",
    problem:
      "When a service breaks, teams bleed time to scattered signals — no single place to track the issue, page the right person, and actually drive it to resolution.",
    approach:
      "A React Native (Expo) mobile app on an Express + MongoDB API, modelled around how incidents actually move: active → escalated → acknowledged → resolved.",
    architecture: [
      "Expo (React Native) client — issues, incidents, projects and notifications",
      "Express REST API, with Socket.IO pushing live incident updates to every client",
      "MongoDB (Mongoose) stores each incident's escalation chain, current level and next-escalation time",
      "Raising an incident starts a 5-minute escalation timer; unacknowledged incidents climb the chain",
      "Firebase Cloud Messaging push notifications reach the on-call engineer's phone",
    ],
    hardPart:
      "Escalation logic — deciding who gets paged, when, and how it climbs if no one acknowledges, all without spamming the whole team on every alert.",
    learned:
      "Incident response is a state machine. Model the states explicitly and the UI, the alerts, and the escalation rules all fall out of it cleanly.",
    links: {
      source: "https://github.com/Mithilbatra/Resolvr---An-Issue-Tracker-Incident-Escalation-System",
    },
  },
  {
    slug: "hivemind",
    title: "Hivemind",
    subtitle: "A self-hosted control room for coding agents",
    kind: "Backend",
    status: "PROTOTYPE",
    severity: 2,
    symptom: "an agent that can edit your repo can also break it while nobody is looking",
    evidence: { src: "/evidence/hivemind.webp", w: 1440, h: 900, caption: "review before commit · built-in demo agent" },
    result: "Nothing is committed until a person has seen the checks and approved the exact diff",
    timeline: "Oct – Nov 2026",
    team: "Solo",
    stack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Next.js", "React", "TypeScript", "Docker"],
    problem:
      "Coding agents are quick, but running several of them means juggling terminals, half-finished branches and changes nobody reviewed.",
    approach:
      "Treat an agent's work like a colleague's pull request. Each task gets a plan, its own checkout, your project's tests and a review screen, with a record of everything that happened.",
    features: [
      { title: "Planned work", body: "A task becomes a graph of smaller steps, run in dependency order." },
      { title: "Isolated checkouts", body: "Every task works in its own git worktree and branch." },
      { title: "Checks and retries", body: "A failing test goes back to the agent as a debugging prompt, up to a limit." },
      { title: "Human approval", body: "Risk score, overlap warnings and the diff, with approve, reject or request changes." },
    ],
    architecture: [
      "The API checks the repo and the task, then queues one job",
      "A worker takes a Redis lock on the task, kept alive by a heartbeat, so nothing else can touch it",
      "The planner returns a graph of steps. If that is invalid, a fixed template is used instead",
      "Each step runs in the worktree, and the files it changed are compared with what its role may change",
      "Your checks run from an allowlist, then the task waits for a person",
    ],
    hardPart:
      "Failure in the middle of a task. If a worker dies, its lock runs out within 60 seconds and the task resumes from the last finished step. A worker that only froze must notice it was replaced and stop before writing anything.",
    learned:
      "Approve the exact diff, not the task. If the files changed after the diff was shown, nothing is committed and the reviewer sees the new version.",
    limitations:
      "It has run with a built-in demo agent and a stand-in script, not with a real coding agent yet. Agents also share a container with the worker, so diffs need a careful read before approval.",
    links: { source: "https://github.com/Mithilbatra/Hivemind" },
  },
  {
    slug: "flowstate",
    title: "FLOWSTATE",
    subtitle: "A live football overlay that reads the match off your screen",
    kind: "Web",
    status: "PROTOTYPE",
    severity: 3,
    symptom: "one misread digit on a scoreboard becomes a goal that never happened",
    evidence: { src: "/evidence/flowstate.webp", w: 1280, h: 900, caption: "demo match · simulated data" },
    result: "A vision model reads each frame; tested code decides what counts as a goal",
    timeline: "Oct – Dec 2026",
    team: "Solo",
    stack: ["TypeScript", "React", "Node.js", "Express", "WebSocket", "Electron", "Gemini API", "Claude API"],
    problem:
      "Free football data gives you a score and little else. The broadcast on your screen shows far more, but only as pixels.",
    approach:
      "Share the tab with the match and a vision model reports what is visible every ten seconds. Ordinary code turns those readings into a match: score, possession, momentum and a plain-English commentary.",
    features: [
      { title: "Screen scan", body: "Reads teams, score, clock and on-screen graphics from the tab or window you share." },
      { title: "Flow meter", body: "Shows momentum from chances, shots and pressure, smoothed over time." },
      { title: "Floating overlay", body: "A small card that stays on top of the video, in the browser or as an Electron window." },
      { title: "Demo mode", body: "A clearly labelled simulated match, so it can be tried without any key." },
    ],
    architecture: [
      "The browser captures one frame every 10 seconds and skips frames that didn't change",
      "The server asks the vision model for JSON that must match a fixed schema",
      "A tracker combines the readings. A score change only counts after two frames agree",
      "Live data, screen scan and demo all feed one shared match format",
      "Updates stream to the dashboard and the overlay over a WebSocket",
    ],
    hardPart:
      "Not trusting a single frame. Replays, adverts and misreads all look like football to a model. Goals come from confirmed score changes only, and a goal cancelled by VAR is removed when the score drops back.",
    learned:
      "Use the model as a sensor, not as the brain. It reports what it sees, and tested code keeps the state. Anything a broadcast can't show appears as a dash, never as an invented number.",
    limitations:
      "The screen scan has read a synthetic frame and test fixtures, but not a real broadcast yet. Match state lives in memory, so a restart clears it.",
    links: { source: "https://github.com/Mithilbatra/FLOWSTATE" },
  },
  {
    slug: "rydar",
    title: "Rydar",
    subtitle: "A ride tracker for bicycles and motorbikes",
    kind: "Mobile",
    status: "SHIPPED",
    severity: 3,
    symptom: "the app dies mid-ride and takes the ride with it",
    evidence: { src: "/evidence/rydar.webp", w: 1440, h: 1040, caption: "start, live ride and summary · simulated ride" },
    result: "Every GPS point is saved on the phone as it arrives, so a crash doesn't lose the ride",
    timeline: "Oct – Nov 2026",
    team: "Solo",
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Supabase"],
    problem:
      "Rides go through places with no signal, on phones that run out of memory. A tracker that waits for the network, or keeps the ride in memory, will lose it sooner or later.",
    approach:
      "The phone is the source of truth. Every point goes into SQLite first, and finished rides wait in a queue until there is a connection. You can also ride as a guest with no account at all.",
    features: [
      { title: "Live ride screen", body: "Route map, speed, distance, climb and a lean gauge, styled like a race broadcast." },
      { title: "Lean angle", body: "Worked out from speed and how fast the heading changes, so any phone mount works." },
      { title: "Crash recovery", body: "Reopen the app after a crash to resume, finish or discard the ride." },
      { title: "Records", body: "Personal bests kept apart for bicycle and motorbike, plus weekly totals and a week streak." },
    ],
    architecture: [
      "GPS readings are filtered for impossible jumps, with a different top speed for each vehicle",
      "Each point is written to SQLite as it arrives",
      "The live screen shows speed, distance, climb and lean from those readings",
      "Finished rides join an upload queue and sync to Supabase when there is a connection",
      "Row-level security in the database keeps each rider's data private",
    ],
    hardPart:
      "Lean angle. A phone's tilt sensor can't measure it, because in a balanced turn the bike and the rider lean together and the sensor reads \"upright\". I used the physics of a steady turn instead, from speed, turn rate and gravity.",
    learned:
      "Decide early who owns the data. Once the phone does, syncing is just a queue that is allowed to be late.",
    limitations:
      "It tracks only while the app is on screen, which is a limit of Expo Go. The lean angle is an estimate and gets less reliable in tight, slow corners. It isn't in the app stores.",
    links: { source: "https://github.com/Mithilbatra/Rydar" },
  },
  {
    slug: "time-windows-for-free",
    title: "Time Windows for Free",
    subtitle: "Fitting delivery time windows into a quantum optimiser without extra qubits",
    kind: "Research",
    status: "RESEARCH",
    severity: 2,
    symptom: "adding delivery windows multiplies the number of qubits you need",
    evidence: { src: "/evidence/time-windows-for-free.webp", w: 955, h: 657, caption: "chance of the best route by circuit depth · my encodings in blue and orange" },
    result: "25 qubits for five customers, where a published slack-qubit encoding needs about 166 on average",
    timeline: "May – Nov 2026",
    team: "Solo author",
    stack: ["Python", "PennyLane", "NumPy", "SciPy", "Streamlit"],
    problem:
      "Planning a delivery route where each customer has a time slot is hard. Putting it on a quantum computer usually means adding extra \"slack\" qubits to enforce the slots, and qubits are scarce.",
    approach:
      "Work out in advance the earliest moment you could reach each customer at each position in the route. If that is already too late, penalise that choice, using terms the problem already has.",
    features: [
      { title: "No extra qubits", body: "The main encoding uses the same qubits and two-qubit terms as a version with no time windows." },
      { title: "Never punishes a good route", body: "The paper proves that a route which meets every window gets no penalty." },
      { title: "Compared with others", body: "Tested against a window-free encoding, a published slack-qubit one and a slack-free variant of it." },
      { title: "Reproducible", body: "Code, results, figures and the paper draft are all in the repository." },
    ],
    architecture: [
      "A dynamic programme finds the earliest possible arrival for every customer and position",
      "Those bounds become penalties on terms the distance cost already uses",
      "A look-ahead version catches more bad routes for a few percent more two-qubit terms",
      "The encodings are compared with simulated annealing and an exact simulation of the quantum algorithm (QAOA)",
      "A script checks the numbers in the paper against the result files",
    ],
    hardPart:
      "Being strict without being wrong. A penalty that catches late routes is easy; one that never touches a valid route needs a proof. The price is that some late routes get through: with up to nine customers, it penalises 69 to 85% of them.",
    learned:
      "Say what you simulated. The look-ahead version beat the window-free one at every depth I tested, but that was noiseless simulation of small problems, and the paper says so.",
    limitations:
      "The quantum results are exact simulations of up to 25 qubits and five customers. Nothing ran on quantum hardware. The paper is a draft and hasn't been peer reviewed.",
    links: { source: "https://github.com/Mithilbatra/time-windows-for-free" },
  },
  {
    slug: "snapassist",
    title: "SnapAssist",
    subtitle: "A meeting assistant that works in airplane mode",
    kind: "AI & ML",
    status: "PROTOTYPE",
    severity: 3,
    symptom: "the meeting is confidential and the notes app wants to upload it",
    evidence: { src: "/evidence/snapassist.webp", w: 1440, h: 1103, caption: "offline web app · a summarised sample meeting" },
    result: "Transcript, decisions, action items and a follow-up email without anything leaving the machine",
    timeline: "Oct 2026",
    stack: ["Python", "FastAPI", "Whisper", "ONNX Runtime", "SQLite"],
    problem:
      "Many meeting assistants send your audio to someone else's server. For a confidential meeting, that rules them out.",
    approach:
      "Run every model on the laptop. It was built for the Snapdragon AI Lab challenge and aimed at the AI chip in Snapdragon PCs, with a normal processor as the fallback so it can be developed anywhere.",
    features: [
      { title: "Record, upload or paste", body: "Speech is transcribed with Whisper, or you can paste a transcript." },
      { title: "Useful notes", body: "A summary with decisions, and action items with owners." },
      { title: "Follow-up email", body: "Drafts the message you would send afterwards." },
      { title: "Questions", body: "Ask about the meeting and get an answer from its transcript." },
    ],
    architecture: [
      "A local web page records or accepts the audio",
      "Whisper turns speech into text, on the AI chip or on the processor",
      "A small language model writes the summary, decisions and action items as JSON",
      "The parser copes with the messy JSON small models produce",
      "Meetings are saved in SQLite on the same machine",
    ],
    hardPart:
      "Building for hardware that wasn't there. It was developed on a Mac, so the code for the Snapdragon chip follows Qualcomm's documentation and sits next to a version that runs on any processor.",
    learned:
      "Small models need forgiving parsers. They wrap JSON in prose or code fences, or change its shape, so the tests cover each of those.",
    limitations:
      "The Snapdragon path is written but hasn't been run on a Snapdragon PC. On an ordinary processor a summary takes one to three minutes, and replies in Hindi aren't reliable with the small development model.",
    links: { source: "https://github.com/Mithilbatra/Snapdragon-AI-Lab-Challenge" },
  },
  {
    slug: "ai-mock-interview",
    title: "AI Mock Interviewer",
    subtitle: "Automated, Role-Based Interview Practice",
    kind: "AI & ML",
    status: "LIVE",
    severity: 3,
    symptom: "interview practice gave feedback too vague to actually act on",
    result: "Every spoken answer comes back as structured JSON — a rating plus 3–5 lines of specific feedback",
    limitations:
      "Ratings come from a single Gemini call without a fixed rubric, so the same answer can score differently between runs. Next step: a rubric in the prompt and averaging across several calls.",
    demoNote:
      "The landing page is public; starting an interview needs a free sign-in (Google or email, via Clerk). There's no guest mode yet — the architecture steps above walk through the full flow.",
    timeline: "2025",
    stack: ["Next.js", "Tailwind CSS", "PostgreSQL", "Drizzle ORM", "Gemini API", "Clerk"],
    problem:
      "Interview prep is mostly static question banks — no questions tailored to your role, and no feedback until a mentor has time for you.",
    approach:
      "Simulate a real interview: generate role-based questions with an LLM, evaluate the answers, and hand back specific, instant feedback — no mentor required.",
    architecture: [
      "Clerk sign-in → pick a role, tech stack and experience level",
      "Gemini generates role-specific interview questions as JSON",
      "Answers are spoken — captured with speech-to-text while the webcam runs",
      "Gemini rates each answer and returns 3–5 lines of feedback as JSON",
      "PostgreSQL (Drizzle ORM) stores interviews, answers and feedback history",
    ],
    hardPart:
      "Getting the model to produce consistent, useful evaluation instead of vague praise — structuring prompts and schemas so feedback is specific and actionable.",
    learned:
      "A model is only as good as the structure around it. Constrain generation and grading with clear schemas and role context and the quality jumps.",
    evidence: {
      src: "/evidence/ai-mock-interview.jpg", w: 1440, h: 900,
      caption: "live app · role-based interviews with instant feedback",
    },
    links: {
      source: "https://github.com/Mithilbatra/automated_ai_interviewer",
      live: "https://automated-ai-interviewer-nbog.vercel.app",
    },
  },
  {
    slug: "amazon-ml-challenge",
    title: "Business Entity Resolution",
    subtitle: "Amazon ML Challenge 2026: matching companies by name and address",
    kind: "AI & ML",
    status: "SHIPPED",
    severity: 2,
    symptom: "the same company appears three times under three spellings",
    result: "54 tests, and a 12-million-pair stress test that stays under 6 GB of memory",
    timeline: "Sep 2026",
    stack: ["Python", "LightGBM", "scikit-learn", "Pandas", "NumPy"],
    problem:
      "Three lists of businesses, no shared IDs, and only a name and an address to go on. Comparing every record with every other one is far too slow, and the rules ban outside data.",
    approach:
      "First cut the problem down: eleven cheap rules pick the pairs worth looking at. Then a model scores those pairs, and a final step decides which to accept, including \"no match at all\".",
    features: [
      { title: "Smart shortlisting", body: "Shared postcodes, name prefixes, sound-alikes and text similarity find likely pairs." },
      { title: "103 signals per pair", body: "Name, address and company-suffix comparisons feed a LightGBM model." },
      { title: "Picks up where it stopped", body: "Every stage saves its result, so a crash costs one stage and not the whole run." },
      { title: "Two notebooks", body: "Generated from the source code, with a test that fails if they fall out of date." },
    ],
    architecture: [
      "Clean names and split addresses into parts, fully offline",
      "Shortlist candidate pairs with eleven rules, one source at a time to save memory",
      "Compute the features in chunks on disk, then score them with LightGBM",
      "Calibrate the scores and choose the cut-off that maximises the contest metric",
      "Clean up conflicting matches and write the submission files",
    ],
    hardPart:
      "Memory. A stress test with 100,000 companies produces about 12 million candidate pairs. Working in chunks and keeping features on disk holds the peak at 5.9 GB, or 3 GB with the low-memory settings.",
    learned:
      "Say what a score means. The demo results look excellent, but the demo data is made up, so the README says they only show that the code works.",
    limitations:
      "The published repository was tested on synthetic data only, so there is no leaderboard score or real-data accuracy to quote.",
    links: { source: "https://github.com/Mithilbatra/AmazonMLChallenge_2026" },
  },
];
export const CASE_FILES: CaseFile[] = CASES.map((c, i) => ({ id: String(i + 1).padStart(3, "0"), ...c }));

/** Small or early projects, listed on /projects without a case study. */
export const SMALLER_BUILDS: { title: string; detail: string; stack: string; source: string }[] = [
  {
    title: "Chatroom",
    detail: "Real-time chat with several rooms, saved history and a rule-based auto-reply bot.",
    stack: "Node.js · Socket.IO · SQLite",
    source: "https://github.com/Mithilbatra/Task1-Task2-in-Chatroom",
  },
  {
    title: "Shortest path on Google Maps",
    detail: "Pick points on a map and see the route found with Dijkstra and A*.",
    stack: "Python · Flask · Google Maps API",
    source: "https://github.com/Mithilbatra/OptimisingPathfinding-Djisktra-A-",
  },
  {
    title: "3D orientation tracker",
    detail: "An Arduino reads a motion sensor and a 3D model on screen turns with it.",
    stack: "Arduino · MPU6050 · Processing",
    source: "https://github.com/Mithilbatra/Project",
  },
];

/** Merged pull requests, newest first. */
export const OPEN_SOURCE: { repo: string; number: number; detail: string; merged: string; url: string }[] = [
  {
    repo: "apache/polaris",
    number: 6180,
    detail: "Made the access-delegation resolver return an explicit NONE instead of an empty Optional.",
    merged: "Dec 2026",
    url: "https://github.com/apache/polaris/pull/6180",
  },
  {
    repo: "apache/fineract",
    number: 7090,
    detail: "Rewrote a native SQL lookup as a type-safe QueryDSL query, with 2 unit tests.",
    merged: "Nov 2026",
    url: "https://github.com/apache/fineract/pull/7090",
  },
  {
    repo: "rabbitmq/rabbitmq-amqp-java-client",
    number: 507,
    detail: "Added the internal-exchange flag and kept it through connection recovery.",
    merged: "Nov 2026",
    url: "https://github.com/rabbitmq/rabbitmq-amqp-java-client/pull/507",
  },
  {
    repo: "crowdin/crowdin-api-client-java",
    number: 436,
    detail: "Fixed a crash when the API returns an empty array for a file's custom fields.",
    merged: "Nov 2026",
    url: "https://github.com/crowdin/crowdin-api-client-java/pull/436",
  },
  {
    repo: "floci-io/floci",
    number: 7922,
    detail: "Made DynamoDB index Query and Scan filter only on projected attributes in this AWS emulator.",
    merged: "Nov 2026",
    url: "https://github.com/floci-io/floci/pull/7922",
  },
  {
    repo: "YeamimHossainSajid/uber-doma-architecture",
    number: 995,
    detail: "Added 25 Mockito unit tests for the audit-compliance service layer.",
    merged: "Oct 2026",
    url: "https://github.com/YeamimHossainSajid/uber-doma-architecture/pull/995",
  },
];

export interface Deployment {
  org: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  stages: string[]; // short pipeline-stage names, one per `work` item
  work: string[];
  tags: string[];
}

export const EXPERIENCE: Deployment[] = [
  {
    org: "HSBC",
    role: "Software Engineering Intern",
    period: "Jun 2026 – Jul 2026",
    summary:
      "Worked across internal enterprise services — an AI chatbot, a microservice integration, and a production Spring Boot app.",
    stages: ["tax-chatbot", "service-integration", "spring-boot-fixes", "deploy-workflows"],
    work: [
      "Improved an internal tax chatbot with better intent recognition, response generation, and workflow automation to handle employee tax queries.",
      "Integrated a microservice into an internal portal via service integration, API integration, and environment configuration.",
      "Supported a Spring Boot service on GCP with production bug fixes and code-quality improvements.",
      "Worked on application debugging, service integration, environment configuration, and production deployment workflows.",
    ],
    tags: ["Spring Boot", "GCP", "Microservices", "NLP", "APIs"],
  },
];

export interface SkillGroup {
  label: string;
  key: string;
  items: string[];
}

export const SKILLS: SkillGroup[] = [
  { label: "Languages", key: "lang", items: ["Java", "Python", "C++", "C", "JavaScript", "TypeScript", "SQL"] },
  { label: "Backend", key: "api", items: ["Spring Boot", "Node.js", "Express", "FastAPI", "Flask", "REST APIs", "Microservices"] },
  { label: "Frontend & Mobile", key: "ui", items: ["React", "Next.js", "React Native", "Tailwind CSS"] },
  { label: "Databases", key: "db", items: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Redis"] },
  { label: "Cloud & DevOps", key: "cloud", items: ["GCP", "AWS", "Azure", "Docker", "GitHub Actions", "Git", "Linux"] },
  { label: "Testing", key: "test", items: ["JUnit", "Mockito", "Testcontainers", "pytest", "Playwright"] },
  { label: "AI / ML", key: "ml", items: ["Machine Learning", "Deep Learning", "scikit-learn", "Pandas", "OpenCV"] },
  { label: "Core", key: "core", items: ["Data Structures & Algorithms", "OOP", "Design Patterns", "DBMS", "Operating Systems"] },
];

export interface Metric {
  value: string;
  label: string;
  detail?: string;
}

/** Semester SGPAs — the one place grades are entered. CGPA is their running
 *  average; the trend popup, hero stat, console and chat all derive from this. */
export const ACADEMIC = {
  sgpa: [9, 8.85, 9.6, 9.1, 8, 9.05, 9.15],
};
const CGPA = (ACADEMIC.sgpa.reduce((a, b) => a + b, 0) / ACADEMIC.sgpa.length).toFixed(2);

export const TELEMETRY: Metric[] = [
  { value: CGPA, label: "CGPA", detail: "B.Tech CSE · NIT Delhi" },
  { value: "99.467%ile", label: "JEE Main", detail: "Top 0.5% nationwide" },
  { value: "AIR 5376", label: "JEE Advanced", detail: "Qualified" },
  { value: "800+", label: "Problems Solved", detail: "Across coding platforms" },
];

export interface Achievement {
  title: string;
  detail: string;
  kind: "award" | "leadership" | "competition";
}

export const ACHIEVEMENTS: Achievement[] = [
  { title: "Gold — MST Tournament 2025", detail: "Held at NIT Jaipur", kind: "award" },
  { title: "Quarter-Finalist — Flipkart GRiD", detail: "National engineering challenge", kind: "competition" },
  { title: "L'Oréal Sustainability Challenge", detail: "Quarter-Finalist", kind: "competition" },
  { title: "Deputy General Secretary — GDSC", detail: "Google Developer Student Clubs, NIT Delhi", kind: "leadership" },
  { title: "Executive — Training & Placement Cell", detail: "NIT Delhi · calling and social media team", kind: "leadership" },
];

export interface Certification {
  title: string;
  issuer: string;
  detail: string;
}

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Apache Cassandra",
    issuer: "Udemy",
    detail: "Distributed database management, fault tolerance, and horizontal scalability.",
  },
  {
    title: "Azure Services",
    issuer: "Microsoft",
    detail: "Designing and deploying scalable cloud solutions — Functions, Storage, DevOps pipelines.",
  },
  {
    title: "C++ Proficient Practitioner",
    issuer: "Edchart",
    detail: "Advanced C++: STL, memory management, and performance optimization.",
  },
];

export interface School {
  name: string;
  qualification: string;
  period: string;
  score: string;
}

export const EDUCATION: School[] = [
  {
    name: "National Institute of Technology, Delhi",
    qualification: "B.Tech, Computer Science & Engineering",
    period: "2023 – 2027",
    score: `CGPA ${CGPA}`,
  },
  {
    name: "Stepping Stones Sr. Sec. School, Chandigarh",
    qualification: "CBSE (Class XII)",
    period: "2022 – 2023",
    score: "91.8%",
  },
  {
    name: "Seth Anandram Jaipuria School, Vasundhara",
    qualification: "CBSE (Class X)",
    period: "2020 – 2021",
    score: "94.6%",
  },
];

export const COURSEWORK: string[] = [
  "Software Engineering",
  "Data Mining",
  "Database Management Systems",
  "Quantum Computing",
  "Machine Learning",
  "Artificial Intelligence",
  "Natural Language Processing",
  "Computer Vision",
  "Pattern Recognition",
  "Probability & Statistics",
  "Optimization Techniques",
];

/** Engineering principles, each pulled from a project above. */
export const RUNBOOK: { rule: string; body: string; from: string }[] = [
  {
    rule: "Honest metrics beat impressive ones",
    body: "Measure what you'd bet on in production. A walk-forward top-3 hit-rate told the truth where a shuffled split flattered.",
    from: "pit-wall",
  },
  {
    rule: "Model the states explicitly",
    body: "Most systems are state machines in disguise. Name the states and the UI, alerts and edge cases fall out of them.",
    from: "resolvr",
  },
  {
    rule: "Constrain the model, not the user",
    body: "An LLM is only as good as the structure around it. Schemas and context beat clever prompts.",
    from: "ai-mock-interview",
  },
  {
    rule: "Leave it more reliable than you found it",
    body: "Bug fixes and code-quality work aren't glamorous; they're what lets a service ship to production.",
    from: "hsbc",
  },
];

export const NAV = [
  { id: "log", label: "Projects" },
  { id: "deployments", label: "Experience" },
  { id: "status", label: "Status" },
  { id: "systems", label: "Skills" },
  { id: "telemetry", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
