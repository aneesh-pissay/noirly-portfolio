export interface Tool {
  label: string;
  /** File name in public/assets/icons, without .svg. */
  icon: string;
}

export interface ToolGroup {
  name: string;
  tools: Tool[];
}

/** What I work with, at work and in my own projects. Each tool appears once. React Native's mark is React's. */
export const stack: ToolGroup[] = [
  {
    name: "Languages",
    tools: [
      { label: "TypeScript", icon: "typescript" },
      { label: "JavaScript", icon: "javascript" },
      { label: "HTML", icon: "html-5" },
      { label: "CSS", icon: "css" },
    ],
  },
  {
    name: "Web and mobile",
    tools: [
      { label: "React", icon: "react" },
      { label: "Next.js", icon: "nextjs" },
      { label: "React Native", icon: "react" },
    ],
  },
  {
    name: "Backend",
    tools: [
      { label: ".NET", icon: "dotnet" },
      { label: "PostgreSQL", icon: "postgresql" },
      { label: "Node.js", icon: "nodejs" },
      { label: "MongoDB", icon: "mongodb" },
    ],
  },
  {
    name: "Cloud and delivery",
    tools: [
      { label: "Azure", icon: "azure" },
      { label: "Docker", icon: "docker" },
      { label: "CI/CD", icon: "github-actions" },
    ],
  },
];

/** AI skills not shipped in a product yet. Move one into `stack` once it is.
 *  The ui-* line icons stand in where a technique has no mark of its own; Bedrock takes the AWS mark. */
export const learning: ToolGroup = {
  name: "Currently learning",
  tools: [
    { label: "Claude API", icon: "claude" },
    { label: "Vercel AI SDK", icon: "vercel" },
    { label: "RAG", icon: "ui-file-search" },
    { label: "MCP", icon: "mcp" },
    { label: "AI agents", icon: "ui-bot" },
    { label: "LLM evals", icon: "ui-list-checks" },
    { label: "Amazon Bedrock", icon: "aws" },
    { label: "MongoDB Vector Search", icon: "mongodb" },
  ],
};
