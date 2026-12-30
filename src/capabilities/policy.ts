import { CAPABILITIES, type Capability, type CapabilityPolicy } from "../contracts/capability.js";

export function createCapabilityPolicy(raw = ""): CapabilityPolicy {
  const known = new Set<string>(CAPABILITIES);
  const grants = new Set<Capability>();

  for (const value of raw.split(",").map((item) => item.trim()).filter(Boolean)) {
    if (!known.has(value)) throw new Error("Unknown capability in KEEMY_CAPABILITIES");
    grants.add(value as Capability);
  }

  const allows = (capability: Capability) => grants.has(capability);
  return {
    allows,
    require(capability) {
      if (!allows(capability)) throw new Error("Capability not granted: " + capability);
    },
  };
}
