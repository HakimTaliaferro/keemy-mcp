import test from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/client";
import { StdioClientTransport } from "@modelcontextprotocol/client/stdio";
import { fileURLToPath } from "node:url";

const serverPath = fileURLToPath(new URL("../src/server.js", import.meta.url));
const brief = { goal: "Build a portfolio", audience: "Artists", deliverables: ["Homepage"] };

async function withClient(grants: string, run: (client: Client) => Promise<void>) {
  const client = new Client({ name: "keemy-test", version: "0.1.0" });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [serverPath],
    env: { KEEMY_CAPABILITIES: grants },
  });
  try {
    await client.connect(transport);
    await run(client);
  } finally {
    await client.close();
  }
}

test("client discovers and invokes all three surfaces", {timeout: 20000}, async () => {
  await withClient("creative.brief.read,knowledge.principles.read,workflow.plan.read", async (client) => {
    assert.deepEqual((await client.listTools()).tools.map((tool) => tool.name), ["creative_brief"]);
    const result = await client.callTool({name:"creative_brief", arguments:brief});
    assert.notEqual(result.isError, true);
    assert.match(JSON.stringify(result), /Build a portfolio/);
    assert.ok((await client.listResources()).resources.some((resource) => resource.uri === "keemy://principles/v1"));
    const resource = await client.readResource({uri:"keemy://principles/v1"});
    assert.match(JSON.stringify(resource), /proposed/);
    assert.ok((await client.listPrompts()).prompts.some((prompt) => prompt.name === "plan_creative_project"));
    const prompt = await client.getPrompt({name:"plan_creative_project", arguments:{goal:"Build a portfolio"}});
    assert.match(JSON.stringify(prompt), /acceptance criteria/);
  });
});

test("ungranted execution and retrieval are denied", {timeout: 20000}, async () => {
  await withClient("", async (client) => {
    const result = await client.callTool({name:"creative_brief", arguments:brief});
    assert.equal(result.isError, true);
    await assert.rejects(() => client.readResource({uri:"keemy://principles/v1"}));
    await assert.rejects(() => client.getPrompt({name:"plan_creative_project", arguments:{goal:"Build a portfolio"}}));
  });
});
