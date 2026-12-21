export interface OssProjectHighlight {
  title: string;
  description: string;
}

export interface OssProjectConfig {
  num: string;
  category: string;
  title: string;
  subtitle: string;
  github_repo: string;
  github_link: string;
  /** Set for a published npm package: the page then shows its download stats. */
  npm_package?: string;
  npm_link?: string;
  /** Where the project runs or is documented, and the words on its link. */
  live_link?: string;
  live_label?: string;
  /** What has been built. Shown in place of the stats when there is no npm package. */
  highlights?: OssProjectHighlight[];
}

export const OSS_PROJECT_CONFIG: OssProjectConfig[] = [
  {
    num: "01",
    category: "Open Source · Claude Code Plugins",
    title: "Quality of Life Mods",
    subtitle:
      "Add-ons for Claude Code. Each one shows something it doesn't show on its own: what you did yesterday, what a repo has cost, which habit to work on next. They install with one command and run on your machine.",
    github_repo: "aseem-upadhyay/qol-mods",
    github_link: "https://github.com/aseem-upadhyay/qol-mods",
    live_link: "https://qolmods.dev/",
    live_label: "Visit qolmods.dev",
    highlights: [
      {
        title: "worktrees",
        description:
          "/worktree lists every git worktree of a repo with how stale it is, its size and who's using it, and removes the ones you're done with.",
      },
      {
        title: "games",
        description:
          "Thirteen games in a side pane for while Claude works, from Tetris and Snake to Wordle and 2048, with 83 milestones and your progress saved.",
      },
      {
        title: "worklog",
        description:
          "What you did, day by day, across every repo, by PR and branch with the time spent. /standup for the meeting, /worklog week for a timesheet.",
      },
      {
        title: "coach",
        description:
          "A weekly report built from your own sessions: one habit to work on, tips at your level, and CLAUDE.md lines and skills worth making.",
      },
      {
        title: "repo-spend",
        description:
          "A live bar above the prompt with what the repo has cost: the running total, today, the last 7 days, and this session's burn rate.",
      },
    ],
  },
  {
    num: "02",
    category: "Browser Game · Three.js + Rapier",
    title: "Fight Simulator",
    subtitle:
      "A superhero fighting game that runs in the browser: you against the AI, one on one, in a city block you can smash each other through. Every model, animation, effect and sound is generated in code, so there are no asset files.",
    github_repo: "xendora/fight-simulator",
    github_link: "https://github.com/xendora/fight-simulator",
    live_link: "https://xendora.github.io/fight-simulator/",
    live_label: "Play in the browser",
    highlights: [
      {
        title: "Combat with answers",
        description:
          "A strike beats a grab, a block beats a strike, a grab beats a block. Around that: parries, throws, fights in the air, a dash in from out of reach and a super hurl.",
      },
      {
        title: "A city that breaks",
        description:
          "Buildings come apart piece by piece, cars are cut in two, the ground craters, and a crowd stops in the street to watch.",
      },
      {
        title: "Three heroes",
        description:
          "Kestrel is fast and light, Basalt hits harder and can pick up a van, and Vesper reaches further than anyone.",
      },
      {
        title: "Reasons to come back",
        description:
          "A fight of the day, a ladder of seven named opponents, survival, twenty challenges, combo trials, and suits and mastery to earn.",
      },
      {
        title: "Fights to watch and keep",
        description:
          "Choreographed movies shot by a director, a cinematic mode where the AI plays both sides, and any knockout saved as an MP4.",
      },
    ],
  },
  {
    num: "03",
    category: "Open Source · CLI Tool",
    title: "parity",
    subtitle:
      "Finds out whether a new build of a site still sends the same analytics events as the old one. It drives both builds in a mobile-web browser, captures every vendor and first-party event, and diffs them attribute by attribute.",
    github_repo: "aseem-upadhyay/parity",
    github_link: "https://github.com/aseem-upadhyay/parity",
    live_link: "https://aseem-upadhyay.github.io/parity/",
    live_label: "See how it works",
    highlights: [
      {
        title: "Side by side",
        description:
          "Open both builds, use each by hand, and a dashboard shows what each one sends and where they differ, as you go.",
      },
      {
        title: "Record and replay",
        description:
          "Record a flow once on the existing build, bind it to the new one, and it is checked on every build from then on, in CI too.",
      },
      {
        title: "16 vendors out of the box",
        description:
          "GA, Google Ads, Facebook, Bing, Hotjar and more, plus your own event APIs. Any other vendor is a setting.",
      },
      {
        title: "Findings to fix from",
        description:
          "One zip per run: an HTML report and a findings.json grouped by root cause, for a person or a coding agent.",
      },
    ],
  },
  {
    num: "04",
    category: "Web App · React + Firestore",
    title: "Net Worth Calculator",
    subtitle:
      "Tracks net worth from a snapshot once or twice a year, and splits growth into what you added, what it earned, and what the currency did. A static React app backed by Firestore, with no server.",
    github_repo: "aseem-upadhyay/networth-calculator",
    github_link: "https://github.com/aseem-upadhyay/networth-calculator",
    live_link: "https://aseem-upadhyay.github.io/networth-calculator/?demo",
    live_label: "Try the demo",
    highlights: [
      {
        title: "Growth, explained",
        description:
          "Every change between two snapshots is split into contributions, returns and currency movement.",
      },
      {
        title: "Separate portfolios",
        description:
          "India, the US or anywhere else: each has its own currency, instruments and timeline, and they add up to one net worth.",
      },
      {
        title: "Rates locked in",
        description:
          "A snapshot keeps the exchange rates of its date, so the display currency can be switched and the history still holds.",
      },
      {
        title: "A demo with no sign-in",
        description: "Fully interactive, kept in memory only, and reset on reload.",
      },
      {
        title: "Yours to take or delete",
        description: "Export to JSON, import it back, or delete the account and its snapshots.",
      },
    ],
  },
  {
    num: "05",
    category: "Open Source · npm Package",
    title: "React Timer",
    subtitle: "A minimalistic yet customizable timer component for React.",
    npm_package: "@xendora/react-timer",
    npm_link: "https://www.npmjs.com/package/@xendora/react-timer",
    github_repo: "xendora/react-timer",
    github_link: "https://github.com/xendora/react-timer",
  },
];
