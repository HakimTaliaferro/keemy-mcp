import type { McpServer } from "@modelcontextprotocol/server";
import type { CapabilityPolicy } from "../contracts/capability.js";

export const PRINCIPLES_URI = "keemy://principles/v1";
export const PRINCIPLES = {
  status: "proposed",
  version: 1,
  principles: [
    "Preserve human creative agency.",
    "Separate intent, capability and execution.",
    "Deny ungranted operations by default.",
    "Make handoffs and outcomes legible to humans.",
    "Keep tools composable and side effects explicit.",
  ],
};

export function registerPrinciples(server: McpServer, policy: CapabilityPolicy): void {
  server.registerResource("principles", PRINCIPLES_URI, {
    description: "Proposed human-centered operating principles.",
    mimeType: "application/json",
  }, async (uri) => {
    policy.require("knowledge.principles.read");
    return { contents: [{ uri: uri.href, mimeType: "application/json", text: JSON.stringify(PRINCIPLES) }] };
  });
}
