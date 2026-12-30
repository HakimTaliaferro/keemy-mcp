# KEEMY-MCP-001

Status: proposed implementation, pending review.

## Runtime

Host/client -> stdio MCP transport -> registered surface -> capability policy -> deterministic handler.

The local process owner grants capabilities through its environment. This is process-level authorization, not remote identity, OAuth, tenant separation or a security sandbox. A local process with access to the configuration can control grants. No network listener or persistent storage is included.

## Intent

Establish a minimal foundation for tools, resources, prompts, capability contracts and future human-to-agent handoffs. The first service is deliberately independent of external infrastructure and builds on the creative and technical practice of Doc Surreal. This repository is the source of truth for its public interfaces and documentation. No external integration is implied.

## Proposed next tools

Halftone image processing, color contrast checking, and print-readiness inspection are candidate tools for a future reviewed implementation. They are not part of KEEMY-MCP-001.

## Acceptance criteria

- TypeScript builds on Node.js 22+.
- An MCP client initializes via stdio and discovers the three registered surfaces.
- Explicitly granted requests succeed; ungranted operations are denied.
- Invalid brief input is rejected; unknown capability names prevent startup.
- No outbound calls, secrets, filesystem writes, subprocess execution from tools or autonomous actions.
- Review the dependency audit, committed lockfile, MIT license and client configuration before release.

## Out of scope

HTTP, authentication, multi-tenancy, agent-to-agent transport, LLM routing, event stores, tool execution against external services, billing, public deployment and npm publishing.
