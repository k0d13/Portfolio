import type { Icon } from "virtual:astro-icon";

export type Social = {
  name: string;
  url: string;
  target?: "_blank" | "_self";
  icon: Icon;
};

export default [
  {
    name: "github",
    url: "https://github.com/k0d13",
    target: "_blank",
    icon: "fa7-brands:github",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/kodie-morgan/",
    target: "_blank",
    icon: "fa7-brands:linkedin",
  },
  {
    name: "discord",
    url: "https://discord.com/users/548150274414608399",
    target: "_blank",
    icon: "fa7-brands:discord",
  },
  {
    name: "email",
    url: "mailto:hi@kodie.nz",
    target: "_blank",
    icon: "fa7-solid:envelope",
  },
] satisfies Social[] as Social[];
