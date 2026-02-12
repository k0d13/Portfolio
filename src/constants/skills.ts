export type Skill = {
  category: string;
  items: string[];
};

export default [
  {
    category: "Languages",
    items: ["TypeScript", "Python", "C#"],
  },

  {
    category: "Frontend Frameworks",
    items: [
      "React",
      "Next.js",
      "Astro",
      "React Native",
      "Expo",
      "TanStack Start",
      "TanStack Router",
      "SSR",
      "SSG",
    ],
  },

  {
    category: "Runtime & Server",
    items: [
      "Node.js",
      "Bun",
      "REST",
      "WebSockets",
      "Hono",
      "tRPC",
      "Vercel",
      "Cloudflare",
      "Docker",
    ],
  },

  {
    category: "UI & Styling",
    items: ["CSS", "Tailwind CSS", "Shadcn UI", "Chakra UI", "Base UI"],
  },

  {
    category: "State & Type-Safety",
    items: ["TanStack Table", "TanStack Query", "Schema Validation", "TanStack Form"],
  },

  {
    category: "Database & Auth",
    items: ["SQL", "Prisma", "Drizzle ORM", "Redis", "Better Auth", "JWT", "Sessions"],
  },

  {
    category: "Testing & Quality",
    items: ["Vitest", "Playwright", "Unit Testing", "Integration Testing", "Linting", "Formatting"],
  },

  {
    category: "Workflow",
    items: ["GitHub", "Monorepos", "Linear", "Figma", "Notion", "Trello"],
  },
] satisfies Skill[] as Skill[];
