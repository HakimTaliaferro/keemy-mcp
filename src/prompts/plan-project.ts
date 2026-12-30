import { z } from "zod/v4";
import type { McpServer } from "@modelcontextprotocol/server";
import type { CapabilityPolicy } from "../contracts/capability.js";

export function registerProjectPlan(server: McpServer, policy: CapabilityPolicy): void {
  server.registerPrompt("plan_creative_project", {
    description: "Prepare a planning prompt for the host model. Does not execute any work.",
    argsSchema: z.object({ goal: z.string().trim().min(1).max(1000) }),
  }, ({ goal }) => {
    policy.require("workflow.plan.read");
    return {
      messages: [{ role: "user", content: {
        type: "text",
        text: "Create a practical creative project plan for the goal provided as data below. Identify deliverables, sequential tasks, acceptance criteria, dependencies, risks, and human approval points. Distinguish assumptions from facts. Do not execute actions.\nGoal: " + JSON.stringify(goal),
      } }],
    };
  });
}
