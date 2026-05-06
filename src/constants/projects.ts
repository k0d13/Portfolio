import type { Icon } from "virtual:astro-icon";

export type Project = {
  name: string;
  logo?: string;
  hidden?: boolean;
  description: string;
  links: Array<{
    name: string;
    url: string;
    icon?: Icon;
  }>;
};

export default [
  {
    name: "Evaluate",
    logo: "/projects/evaluate.png",
    description:
      "Run code in any programming language from anywhere, anytime, using the web app, browser extension, or Discord bot.",
    links: [
      { name: "website", url: "https://evaluate.run" },
      {
        name: "browser extension",
        url: "https://evaluate.run/products/browser-extension",
        icon: "fa7-brands:chrome",
      },
      {
        name: "discord bot",
        url: "https://evaluate.run/products/discord-bot",
        icon: "fa7-brands:discord",
      },
      {
        name: "source",
        url: "https://github.com/k0d13/evaluate",
        icon: "fa7-brands:github",
      },
    ],
  },

  {
    name: "Regexplain",
    logo: "https://regexpla.in/favicon.svg",
    description:
      "Turn any regular expression into a clear, interactive railroad diagram, with plain-English explanations and live match testing.",
    links: [{ name: "website", url: "https://regexpla.in" }],
  },

  {
    name: "Tinct",
    logo: "https://tinct.ink/favicon.svg",
    description:
      "Pull colour palettes from any image, Tinct extracts the colours that define it, then highlights combinations that are clear, balanced, and ready to ship.",
    links: [{ name: "website", url: "https://tinct.ink" }],
  },

  {
    name: "NPM Packages",
    hidden: true,
    description: "Add WebSocets to Next.js routes; format and parse durations with localisation.",
    links: [
      {
        name: "source",
        url: "https://github.com/k0d13?tab=repositories&q=node+module&type=source",
        icon: "fa7-brands:github",
      },
    ],
  },
  {
    name: "Steam Client Plugins",
    hidden: true,
    description:
      "Track non-Steam playtimes; fix fullscreen notifications; and display game sizes on disk.",
    links: [
      {
        name: "source",
        url: "https://github.com/k0d13?tab=repositories&q=steam+plugin&type=source",
        icon: "fa7-brands:github",
      },
    ],
  },
] satisfies Project[] as Project[];
