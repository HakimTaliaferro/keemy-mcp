import { z } from "zod/v4";
import type { McpServer } from "@modelcontextprotocol/server";
import type { CapabilityPolicy } from "../contracts/capability.js";

const boundedText = z.string().trim().min(1).max(1000);

export const creativeBriefSchema = z.object({
  goal: boundedText,
  audience: boundedText,
  deliverables: z.array(boundedText).min(1).max(12),
  constraints: z.array(boundedText).max(12).optional(),
});

export type CreativeBriefInput = z.infer<typeof creativeBriefSchema>;

export function buildCreativeBrief(input: CreativeBriefInput) {
  const validated = creativeBriefSchema.parse(input);
  return {
    schemaVersion: "1",
    goal: validated.goal,
    audience: validated.audience,
    deliverables: [...new Set(validated.deliverables)],
    constraints: [...new Set(validated.constraints ?? [])],
  };
}

export function registerCreativeBrief(server: McpServer, policy: CapabilityPolicy): void {
  server.registerTool("creative_brief", {
    description: "Normalize supplied project details into a structured creative brief. No external actions.",
    inputSchema: creativeBriefSchema,
    annotations: { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false },
  }, async (input) => {
    if (!policy.allows("creative.brief.read")) {
      return { isError: true, content: [{ type: "text", text: "Capability not granted: creative.brief.read" }] };
    }
    const brief = buildCreativeBrief(input);
    return { content: [{ type: "text", text: JSON.stringify(brief) }] };
  });
}
