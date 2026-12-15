// WebMCP: exposes tools to in-browser AI agents via navigator.modelContext.
// No-op in browsers that don't implement the API.
import { readOnlyTools } from "./agent-data";

type ToolResult = { content: Array<{ type: "text"; text: string }> };

interface ModelContext {
  registerTool?: (tool: {
    name: string;
    description: string;
    inputSchema: object;
    annotations?: Record<string, unknown>;
    execute: (args: Record<string, unknown>) => Promise<ToolResult> | ToolResult;
  }) => unknown;
}

const text = (value: unknown): ToolResult => ({
  content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }],
});

const SECTIONS = ["home", "about", "projects", "skills", "contact"] as const;

export function registerWebMcpTools() {
  const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
  if (!mc?.registerTool) return;

  for (const tool of readOnlyTools) {
    mc.registerTool({
      name: tool.name,
      description: tool.description,
      inputSchema: tool.inputSchema,
      annotations: { readOnlyHint: true },
      execute: (args) => text(tool.run(args as { lang?: string })),
    });
  }

  mc.registerTool({
    name: "go_to_section",
    description: "Scroll the portfolio page to a section: home, about, projects, skills or contact.",
    inputSchema: {
      type: "object",
      properties: { section: { type: "string", enum: SECTIONS } },
      required: ["section"],
      additionalProperties: false,
    },
    execute: (args) => {
      const section = String(args.section);
      const el = document.getElementById(section);
      if (!el) return text(`Section "${section}" not found.`);
      el.scrollIntoView({ behavior: "smooth" });
      return text(`Scrolled to the "${section}" section.`);
    },
  });
}
