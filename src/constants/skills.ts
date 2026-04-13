export type Skill = {
  category: string;
  items: string[];
};

export default [
  {
    category: "Frontend Frameworks",
    items: [
      "React",
      "Next.js",
      "Astro",
      "TanStack Start",
      "TanStack Router",
      "React Native",
      "Expo",
      "Expo Router",
      "React Native Web",
      "SSR",
      "SSG",
    ],
  },

  {
    category: "Runtime & Server",
    items: [
      "Node.js",
      "Bun",
      "Hono",
      "tRPC",
      "WebSockets",
      "Vercel",
      "Cloudflare",
      "Docker",
      "Use Workflow",
    ],
  },

  {
    category: "UI & Styling",
    items: [
      "Tailwind CSS",
      "Nativewind",
      "Shadcn UI",
      "Chakra UI",
      "Base UI",
      "React Native Reanimated",
    ],
  },

  {
    category: "State & Type-Safety",
    items: ["TanStack Query", "TanStack Table", "TanStack Form", "Schema Validation"],
  },

  {
    category: "Database & Auth",
    items: ["SQL", "Prisma", "Drizzle ORM", "Redis", "Better Auth"],
  },

  {
    category: "Testing & Quality",
    items: ["Vitest", "Playwright", "Linting", "Formatting"],
  },

  {
    category: "Workflow",
    items: ["GitHub", "Monorepos", "Linear", "Figma", "Notion", "Trello"],
  },
] satisfies Skill[] as Skill[];
