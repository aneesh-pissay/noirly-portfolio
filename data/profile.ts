export interface HeroStat {
  value: string;
  label: string;
}

export interface ContactEntry {
  label: string;
  href: string;
}

export interface ProfileContact {
  email: ContactEntry;
  linkedin: ContactEntry;
  github: ContactEntry;
}

export interface Profile {
  name: string;
  role: string;
  badge: string;
  title: string;
  description: string;
  heroStats: HeroStat[];
  techChips: string[];
  aboutTitle: string;
  aboutBio: string;
  aboutPoints: string[];
  heroHighlights: string[];
  experienceSubtitle: string;
  stackSubtitle: string;
  workSubtitle: string;
  ctaTitle: string;
  ctaSubtitle: string;
  contact: ProfileContact;
  profileImage?: string | null;
}

export const profile: Profile = {
  name: "Aneesh Pissay",
  role: "Full Stack Engineer",
  badge: "Full Stack Engineer · 5+ years · Bangalore",
  title: "I build web and mobile products end to end",
  description:
    "I'm Aneesh, a full stack developer. For 5+ years I've built web and mobile apps with React, Next.js, React Native and TypeScript. I work with .NET and Azure in production, and with Node.js and MongoDB in my own projects. I'm now learning to build AI features.",
  heroStats: [
    { value: "5+", label: "Years experience" },
    { value: "Full Stack", label: "Web · Mobile · AI" },
    { value: "Cloud & AI", label: "AWS · Docker · Evals" },
  ],
  techChips: [
    "React",
    "Next.js",
    "TypeScript",
    "React Native",
    "Node.js",
    "MongoDB",
    "AWS",
    "Docker",
    "Vercel AI SDK",
    "Claude API",
    "RAG",
    "MCP",
  ],
  aboutTitle: "Approach to engineering",
  aboutBio:
    "Across 5+ years in the industry, work has spanned the full stack — schema design, API contracts, component libraries, mobile builds, LLM workflows, and release pipelines. The focus is readable code, measurable reliability, and polished product experiences.",
  aboutPoints: [
    "Clear architecture — typed interfaces, reusable components, structured AI outputs, and APIs that are straightforward to extend",
    "End-to-end ownership — comfortable moving from streaming UI details to vector search queries, MCP servers, and deployment config",
    "Production discipline — performance tuning, error handling, automated LLM evals, and CI/CD so releases stay predictable",
  ],
  heroHighlights: [
    "Web apps with React, Next.js, and TypeScript",
    "Cross-platform mobile with React Native",
    "AI features with Claude API, Vercel AI SDK, RAG, and MCP",
    "Node.js backends, MongoDB, AWS Bedrock, and Docker",
  ],
  experienceSubtitle: "Production web and mobile systems, most recent first",
  stackSubtitle: "Technologies used for full stack web, mobile, and AI engineering",
  workSubtitle: "Selected projects that showcase an approach to design and engineering",
  ctaTitle: "Let's connect",
  ctaSubtitle:
    "I'm based in Bangalore and open to full stack roles, remote or in the office, and to teams where I can grow into AI engineering.",
  contact: {
    email: { label: "aneeshpissay330@gmail.com", href: "mailto:aneeshpissay330@gmail.com" },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aneesh-pissay-1559a31a9",
    },
    github: { label: "GitHub", href: "https://github.com/aneesh-pissay" },
  },
};
