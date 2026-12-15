// Content negotiation: serve the Markdown twin of a page when an agent
// sends "Accept: text/markdown". Browsers keep getting HTML.
import type { Context } from "https://edge.netlify.com";

const MARKDOWN_FOR: Record<string, string> = {
  "/": "/index.md",
  "/index.html": "/index.md",
  "/about": "/about/index.md",
  "/about/": "/about/index.md",
  "/contact": "/contact/index.md",
  "/contact/": "/contact/index.md",
  "/terms": "/terms/index.md",
  "/terms/": "/terms/index.md",
};

function prefersMarkdown(accept: string): boolean {
  let md = -1;
  let html = -1;
  for (const part of accept.toLowerCase().split(",")) {
    const [type, ...params] = part.trim().split(";");
    const qParam = params.find((p) => p.trim().startsWith("q="));
    const q = qParam ? parseFloat(qParam.trim().slice(2)) : 1;
    if (type === "text/markdown" || type === "text/x-markdown") md = Math.max(md, q);
    if (type === "text/html") html = Math.max(html, q);
  }
  return md > 0 && md >= html;
}

export default async (request: Request, context: Context) => {
  const mdPath = MARKDOWN_FOR[new URL(request.url).pathname];
  if (!mdPath || !prefersMarkdown(request.headers.get("accept") ?? "")) {
    const res = await context.next();
    res.headers.append("Vary", "Accept");
    return res;
  }

  const md = await fetch(new URL(mdPath, request.url));
  if (!md.ok) return context.next();

  return new Response(md.body, {
    status: 200,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      Link: '</llms.txt>; rel="describedby"; type="text/plain"',
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
};

export const config = { path: ["/", "/index.html", "/about", "/about/", "/contact", "/contact/", "/terms", "/terms/"] };
