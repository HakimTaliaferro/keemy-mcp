# keemy-mcp

An open-source Model Context Protocol server connecting AI agents with tools, creative workflows, structured resources, and human-centered digital experiences.

## KEEMY-MCP-001

A local-first proof of concept for Open Ghost and Surrealium principles. The initial server uses Node.js, TypeScript, the MCP TypeScript SDK v2, Zod and stdio. No API key, external model, database or network listener is needed at runtime.

### Quick start

Requires Node.js 22 or later.

```sh
npm install
npm run build
npm test
```

Configure an MCP host using `examples/mcp-client.json` (replace the absolute path). To explore with MCP Inspector:

```sh
KEEMY_CAPABILITIES=creative.brief.read,knowledge.principles.read,workflow.plan.read npx @modelcontextprotocol/inspector node dist/src/server.js
```

### Initial surfaces

| Surface | Name | Purpose |
| --- | --- | --- |
| Tool | `creative_brief` | Normalize a project goal, audience, deliverables and constraints into a structured brief. |
| Resource | `keemy://principles/v1` | Read proposed foundational operating principles. |
| Prompt | `plan_creative_project` | Prepare a goal-oriented planning prompt for the host model. |

Capabilities must be explicitly granted by the local process owner through `KEEMY_CAPABILITIES`. An omitted or empty value grants nothing. Unknown capabilities cause startup to fail. Discovery metadata is public; execution and resource/prompt retrieval are gated.

Tools return data, not AI-generated output. The host may use the prompt with its own model.

### Development

- `npm run typecheck` checks TypeScript.
- `npm test` builds, then runs unit and stdio integration tests.
- See [architecture](docs/architecture.md) for scope, constraints and acceptance criteria.

License selection is pending owner approval. No redistribution license is granted yet. Changes go through branches and review before owner-approved merge.
