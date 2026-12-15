// Shared, read-only portfolio data for AI agents.
// Used by the in-browser WebMCP tools (src/lib/webmcp.ts) and by the
// remote MCP server (netlify/functions/mcp.mts), so both stay in sync
// with src/config/portfolio.ts.
import { content, portfolioConfig } from "../config/portfolio";

export const SITE_URL = "https://diegowhite99.netlify.app";

export type Lang = "en" | "es";

const pick = (lang?: string): Lang => (lang === "es" ? "es" : "en");

export function getProfile(lang?: string) {
  const c = content[pick(lang)];
  return {
    name: c.personal.name,
    title: c.personal.title,
    subtitle: c.personal.subtitle,
    about: c.about.description,
    experience: c.about.experience,
    location: portfolioConfig.contact.location,
    cvUrl: c.personal.cvUrl,
    website: SITE_URL,
  };
}

export function listProjects(lang?: string) {
  return content[pick(lang)].projects.map((p) => ({
    title: p.title,
    description: p.description,
    technologies: p.technologies,
    repository: p.github,
    demo: "demo" in p && p.demo && p.demo !== "#" ? p.demo : undefined,
  }));
}

export function getSkills(lang?: string) {
  const s = content[pick(lang)].skills;
  return {
    categories: s.categories.map((cat) => ({
      title: cat.title,
      skills: cat.skills.map((sk) => `${sk.name} (${sk.level}%)`),
    })),
    technologies: s.technologies,
  };
}

export function getContact() {
  const { email, phone, location, social } = portfolioConfig.contact;
  return {
    email,
    phone,
    location,
    social,
    contactPage: `${SITE_URL}/contact/`,
  };
}

const langSchema = {
  type: "object",
  properties: {
    lang: {
      type: "string",
      enum: ["en", "es"],
      description: "Response language: 'en' (English, default) or 'es' (Spanish).",
    },
  },
  additionalProperties: false,
} as const;

const emptySchema = { type: "object", properties: {}, additionalProperties: false } as const;

/** Read-only tool definitions shared by WebMCP and the MCP server. */
export const readOnlyTools = [
  {
    name: "get_profile",
    description:
      "Get Diego Castelblanco's professional profile: name, title, summary, experience, location and CV link.",
    inputSchema: langSchema,
    run: (args: { lang?: string }) => getProfile(args?.lang),
  },
  {
    name: "list_projects",
    description:
      "List Diego Castelblanco's portfolio projects with description, technologies, repository and demo links.",
    inputSchema: langSchema,
    run: (args: { lang?: string }) => listProjects(args?.lang),
  },
  {
    name: "get_skills",
    description: "Get Diego Castelblanco's technical skills grouped by category, with self-assessed level.",
    inputSchema: langSchema,
    run: (args: { lang?: string }) => getSkills(args?.lang),
  },
  {
    name: "get_contact_info",
    description: "Get Diego Castelblanco's public contact details: email, phone, location and social profiles.",
    inputSchema: emptySchema,
    run: () => getContact(),
  },
];
