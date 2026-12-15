// Minimal stateless MCP server (Streamable HTTP transport, JSON responses).
// Read-only: serves the same portfolio data as the site and the WebMCP tools.
import { readOnlyTools } from "../../src/lib/agent-data";

const PROTOCOL_VERSIONS = ["2025-06-18", "2025-03-26", "2024-11-05"];
const SERVER_INFO = { name: "diegowhite99-portfolio", title: "Diego Castelblanco — Portfolio", version: "1.0.0" };

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version",
};

type RpcRequest = { jsonrpc: "2.0"; id?: string | number | null; method: string; params?: Record<string, any> };

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

const ok = (id: RpcRequest["id"], result: unknown) => ({ jsonrpc: "2.0", id, result });
const fail = (id: RpcRequest["id"], code: number, message: string) => ({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

function handle(msg: RpcRequest) {
  const { id, method, params } = msg;
  switch (method) {
    case "initialize": {
      const requested = params?.protocolVersion;
      return ok(id, {
        protocolVersion: PROTOCOL_VERSIONS.includes(requested) ? requested : PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER_INFO,
        instructions: "Read-only information about Diego Castelblanco's portfolio. Pass lang='es' for Spanish.",
      });
    }
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, {
        tools: readOnlyTools.map(({ name, description, inputSchema }) => ({
          name,
          description,
          inputSchema,
          annotations: { readOnlyHint: true, openWorldHint: false },
        })),
      });
    case "tools/call": {
      const tool = readOnlyTools.find((t) => t.name === params?.name);
      if (!tool) return fail(id, -32602, `Unknown tool: ${params?.name}`);
      const data = tool.run(params?.arguments ?? {});
      return ok(id, { content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: Array.isArray(data) ? { items: data } : data });
    }
    default:
      return fail(id, -32601, `Method not found: ${method}`);
  }
}

export default async (req: Request) => {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") {
    return new Response("Method Not Allowed. This MCP server is stateless; POST JSON-RPC messages.", {
      status: 405,
      headers: { ...cors, Allow: "POST, OPTIONS" },
    });
  }

  let body: RpcRequest | RpcRequest[];
  try {
    body = await req.json();
  } catch {
    return json(fail(null, -32700, "Parse error"), 400);
  }

  const messages = Array.isArray(body) ? body : [body];
  const responses = messages.filter((m) => m && m.id !== undefined).map(handle);

  // Only notifications/responses: acknowledge with 202 and no body.
  if (responses.length === 0) return new Response(null, { status: 202, headers: cors });
  return json(Array.isArray(body) ? responses : responses[0]);
};

export const config = { path: "/mcp" };
