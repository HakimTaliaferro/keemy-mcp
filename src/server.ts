import { StdioServerTransport } from "@modelcontextprotocol/server/stdio";
import { createServer } from "./create-server.js";

async function main() {
  const server = createServer(process.env.KEEMY_CAPABILITIES);
  await server.connect(new StdioServerTransport());
  console.error("keemy-mcp listening on stdio");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Keemy MCP failed to start");
  process.exitCode = 1;
});
