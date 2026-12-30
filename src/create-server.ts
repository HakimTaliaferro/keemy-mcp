import { McpServer } from "@modelcontextprotocol/server";
import { createCapabilityPolicy } from "./capabilities/policy.js";
import { registerCreativeBrief } from "./tools/creative-brief.js";
import { registerPrinciples } from "./resources/principles.js";
import { registerProjectPlan } from "./prompts/plan-project.js";

export function createServer(rawCapabilities = ""): McpServer {
  const policy = createCapabilityPolicy(rawCapabilities);
  const server = new McpServer({ name: "keemy-mcp", version: "0.1.0" });
  registerCreativeBrief(server, policy);
  registerPrinciples(server, policy);
  registerProjectPlan(server, policy);
  return server;
}
