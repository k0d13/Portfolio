export type Project = {
  name: string;
  url: string;
  logo?: string;
  description: string;
  /** Shown instead of the link's domain, for when it's long or unhelpful */
  linkLabel?: string;
  /** Tucked behind its group's "more" toggle */
  more?: boolean;
};

export type ProjectGroup = {
  label: string;
  projects: Project[];
};

export default [
  {
    label: "Apps",
    projects: [
      {
        name: "Reckon",
        url: "https://reckon.so",
        logo: "/projects/reckon.svg",
        description:
          "A guessing game on real numbers. Call which of two is higher, or slot each into a line, and see how long your streak lasts.",
      },
      {
        name: "Evaluate",
        url: "https://evaluate.run",
        logo: "/projects/evaluate.png",
        description:
          "Run code in 70+ languages from the web, a browser extension, or a Discord bot.",
      },
      {
        name: "Regexplain",
        url: "https://regexpla.in",
        logo: "https://regexpla.in/favicon.svg",
        description:
          "Turn any regular expression into an interactive railroad diagram, with plain-English explanations and live matching.",
        more: true,
      },
      {
        name: "Tinct",
        url: "https://tinct.ink",
        logo: "https://tinct.ink/favicon.svg",
        description:
          "Pull a colour palette from any image, and see which combinations are clear and balanced enough to ship.",
        more: true,
      },
    ],
  },

  {
    label: "Open source",
    projects: [
      {
        name: "next-ws",
        url: "https://github.com/k0d13/next-ws",
        description: "WebSockets inside Next.js app routes.",
      },
      {
        name: "SayKit",
        url: "https://saykit.js.org",
        description:
          "Compile-time i18n for JavaScript, with adapters for React, Next.js and more.",
      },
      {
        name: "Epic Games for Steam",
        url: "https://github.com/k0d13/steam-epic-games",
        description:
          "Browse, install and launch your Epic Games library without leaving Steam.",
      },
      {
        name: "enhanced-ms",
        url: "https://github.com/k0d13/enhanced-ms",
        description: "Format and parse time durations, with operators and localisation.",
        more: true,
      },
      {
        name: "Non-Steam Playtimes",
        url: "https://steambrew.app/plugin?id=02bed50d10a8",
        description: "Track playtime in Steam for games and apps added from outside it.",
        more: true,
      },
      {
        name: "Size on Disk",
        url: "https://steambrew.app/plugin?id=e73371b61eef",
        description: "See how much space each game takes up, right in your Steam library.",
        more: true,
      },
      {
        name: "Fullscreen Notifications Fix",
        url: "https://steambrew.app/plugin?id=84b2f76a6f1a",
        description: "Make Steam notifications show up over fullscreen non-Steam games.",
        more: true,
      },
      {
        name: "Pūkeko",
        url: "https://github.com/k0d13/pukeko",
        description: "A personal Claude assistant on Discord, run from your own server.",
        more: true,
      },
      {
        name: "Switchboard",
        url: "https://github.com/k0d13/Switchboard",
        description:
          "A Windows tray app for my PC utilities, like handing a shared monitor to my Xbox.",
        more: true,
      },
    ],
  },
] satisfies ProjectGroup[] as ProjectGroup[];
