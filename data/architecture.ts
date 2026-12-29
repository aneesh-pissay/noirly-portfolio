export type ArchIconKey = "Monitor" | "Sparkles" | "Server" | "Database" | "Cloud";

export interface ArchLayer {
  id: string;
  label: string;
  iconKey: ArchIconKey;
  tech: string[];
}

/** Top-to-bottom slice of a typical production stack, used in the About section. */
export const archLayers: ArchLayer[] = [
  {
    id: "ui",
    label: "User Interface",
    iconKey: "Monitor",
    tech: ["React", "Next.js", "React Native"],
  },
  {
    id: "ai",
    label: "AI Layer",
    iconKey: "Sparkles",
    tech: ["Claude API", "Vercel AI SDK", "RAG", "MCP"],
  },
  {
    id: "api",
    label: "API Layer",
    iconKey: "Server",
    tech: ["Node.js", "Express.js", "REST APIs", "OAuth 2.0 / OIDC"],
  },
  {
    id: "db",
    label: "Data Layer",
    iconKey: "Database",
    tech: ["MongoDB", "Vector Search", "Firebase"],
  },
  {
    id: "deploy",
    label: "Deployment",
    iconKey: "Cloud",
    tech: ["AWS", "Amazon Bedrock", "Docker", "CI/CD"],
  },
];
