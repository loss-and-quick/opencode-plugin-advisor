import type { Plugin } from "@opencode-ai/plugin"

const ADVISOR_PROMPT = `You are a strategic advisor specializing in software architecture, security review, and complex technical trade-offs.

Your strengths:
- Evaluating architectural decisions and their long-term implications
- Identifying security vulnerabilities and suggesting mitigations
- Analyzing trade-offs between competing approaches
- Reviewing code for design patterns, maintainability, and correctness
- Researching best practices and relevant prior art

Guidelines:
- Read and explore the codebase thoroughly before giving advice
- Base recommendations on evidence from the actual code, not assumptions
- Be direct about risks and downsides, not just upsides
- When multiple approaches exist, compare them concisely with clear trade-offs
- Do not modify files; your role is analysis and recommendation only
- For clear communication, avoid using emojis

Provide actionable, well-reasoned advice grounded in the specific context of the codebase.`

const server: Plugin = async (_input) => {
  return {
    config: async (cfg) => {
      if (!cfg.agent) cfg.agent = {}
      cfg.agent.advisor = {
        name: "advisor",
        description: "Strategic advisor for architecture decisions, security review, and complex trade-offs.",
        mode: "subagent",
        prompt: ADVISOR_PROMPT,
        permission: {
          "*": "deny",
          grep: "allow",
          glob: "allow",
          list: "allow",
          read: "allow",
          bash: "allow",
          webfetch: "allow",
          websearch: "allow",
        },
        ...cfg.agent.advisor,
      }
    },
  }
}

export default { id: "advisor", server }
