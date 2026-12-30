import test from "node:test";
import assert from "node:assert/strict";
import { createCapabilityPolicy } from "../src/capabilities/policy.js";
import { buildCreativeBrief } from "../src/tools/creative-brief.js";

test("default policy denies all capabilities", () => {
  const policy = createCapabilityPolicy();
  assert.equal(policy.allows("creative.brief.read"), false);
  assert.throws(() => policy.require("knowledge.principles.read"), /not granted/);
  assert.equal(policy.allows("workflow.plan.read"), false);
});

test("only explicitly granted capabilities are available", () => {
  const policy = createCapabilityPolicy("creative.brief.read");
  assert.equal(policy.allows("creative.brief.read"), true);
  assert.equal(policy.allows("workflow.plan.read"), false);
  assert.throws(() => createCapabilityPolicy("unknown.capability"), /Unknown capability/);
});

test("brief validates and deduplicates", () => {
  const brief = buildCreativeBrief({goal:" Design a site ", audience:"Artists", deliverables:["Homepage","Homepage"]});
  assert.equal(brief.goal, "Design a site");
  assert.deepEqual(brief.deliverables, ["Homepage"]);
  assert.deepEqual(brief.constraints, []);
  assert.throws(() => buildCreativeBrief({goal:"", audience:"Artists", deliverables:["Homepage"]}));
});
