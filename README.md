# keemy-mcp

A creative toolkit for AI assistants, built on the [Model Context Protocol](https://modelcontextprotocol.io) (MCP).

Keemy MCP is designed to give AI agents practical tools for art, design, print and creative workflows.

Created by Hakim Taliaferro ([@docsurreal](https://github.com/docsurreal)). Developed first for Doc Surreal's creative and technical practice, with a reusable foundation for others. This repository is the authoritative source for Keemy MCP.

## Status

Early development. The local server and three initial MCP surfaces are implemented in the repository; the art and print tools below are proposed, not available yet. No production service is deployed.

## KEEMY-MCP-001

A local-first experiment in making creative work, structured knowledge and human-centered agent workflows more accessible. The initial server uses Node.js, TypeScript, the MCP TypeScript SDK v2, Zod and stdio. No API key, external model, database or network listener is needed at runtime.

### Quick start

Requires Node.js 22 or later.

```sh
npm ci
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

### Proposed creative tools

| Tool | Purpose |
| --- | --- |
| Halftone | Turn images into halftone artwork. |
| Contrast check | Evaluate color pairs for readable contrast. |
| Print check | Inspect artwork against explicit print-readiness requirements. |

These are roadmap proposals, not implemented features or release commitments.

### Development

- `npm run typecheck` checks TypeScript.
- `npm test` builds, then runs unit and stdio integration tests.
- See the [changelog](CHANGELOG.md) for development milestones.
- See [architecture](docs/architecture.md) for scope, constraints and acceptance criteria.

Licensed under the [MIT License](LICENSE). Changes go through branches and review before owner-approved merge. The package is not published to npm.
