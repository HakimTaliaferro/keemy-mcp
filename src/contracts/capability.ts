export const CAPABILITIES = [
  "creative.brief.read",
  "knowledge.principles.read",
  "workflow.plan.read",
] as const;

export type Capability = (typeof CAPABILITIES)[number];

export interface CapabilityPolicy {
  allows(capability: Capability): boolean;
  require(capability: Capability): void;
}
