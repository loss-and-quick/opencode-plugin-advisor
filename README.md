# @opencode-ai/plugin-advisor

Strategic advisor subagent for OpenCode that provides architecture decisions, security review, and complex trade-off analysis.

## Installation

```bash
npm install @opencode-ai/plugin-advisor
```

## Usage

Add to your OpenCode config (`.opencode/config.json` or `opencode.config.json`):

```json
{
  "plugin": ["@opencode-ai/plugin-advisor"]
}
```

Or install via CLI:

```bash
opencode plugin @opencode-ai/plugin-advisor
```

## Features

The advisor subagent provides:

- **Architecture decisions**: Evaluates long-term implications of design choices
- **Security review**: Identifies vulnerabilities and suggests mitigations
- **Trade-off analysis**: Compares competing approaches with clear pros/cons
- **Code review**: Reviews for design patterns, maintainability, and correctness
- **Best practices**: Researches relevant prior art and industry standards

## Usage in OpenCode

Invoke the advisor using `@advisor` mentions:

```
@advisor How should I structure authentication in this microservices architecture?
@advisor Review the security implications of this API design
@advisor What are the trade-offs between REST and GraphQL for this use case?
```

## Permissions

The advisor has read-only access:
- ✅ grep, glob, list, read
- ✅ bash (for inspection commands)
- ✅ webfetch, websearch
- ❌ write, edit, or any modification tools

## License

MIT
