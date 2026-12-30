# Changelog

All notable changes to Keemy MCP will be documented in this file.

Versions follow [Semantic Versioning](https://semver.org/). This changelog records repository milestones and distinguishes implemented changes from public releases.

## [Unreleased]

### Added

- Changelog to track implementation milestones and future releases.

## [0.1.0] - 2026-12-30

Initial development milestone (KEEMY-MCP-001). Merged to the repository; not published as an npm package or production service.

### Added

- Local TypeScript MCP server using the MCP SDK v2 and stdio transport.
- `creative_brief` tool for validating and normalizing creative project details.
- `keemy://principles/v1` resource containing proposed human-centered operating principles.
- `plan_creative_project` prompt for planning creative projects in an MCP host.
- Capability contracts and explicit, default-deny process-level permissions.
- Zod input validation, example MCP client configuration, architecture documentation and dependency lockfile.
- Unit and stdio integration tests.
- MIT license and project attribution to Hakim Taliaferro (Doc Surreal).

### Verification

- TypeScript build and five tests passed with Node.js 24.24.0, including granted and denied MCP operations.
- npm audit reported zero vulnerabilities at the time of verification.
- Independent review and Node.js 22 verification remain pending.

### Planned (not included in 0.1.0)

- Halftone artwork processing.
- Color contrast checking.
- Print-readiness inspection.

[0.1.0]: https://github.com/HakimTaliaferro/keemy-mcp/pull/1
