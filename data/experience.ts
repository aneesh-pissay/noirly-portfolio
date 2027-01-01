/** One piece of work, told as a case study. A fact that is not known yet starts with "TODO:" and
 *  shows on the page as marked text: replace it with the real fact before publishing, never a guess. */
export interface CaseStudy {
  id: string;
  title: string;
  problem: string;
  role: string;
  stack: string;
  /** One entry per line; a known result and a missing figure can sit side by side. */
  result: string[];
}

export interface WorkExperience {
  role: string;
  company: string;
  period: string;
  caseStudies: CaseStudy[];
}

export const workExperience: WorkExperience[] = [
  {
    role: "Full Stack Developer",
    company: "Cloudsight Nexus Inc.",
    period: "September 2021 – Present",
    caseStudies: [
      {
        id: "apps",
        title: "Web and mobile applications",
        problem: "TODO: what did the business or its users need from these apps?",
        role: "I built full stack web and mobile applications, and created the reusable component libraries behind them.",
        stack: "TODO: which tools did this work use?",
        result: [
          "The component libraries improved development efficiency.",
          "TODO: by how much, or what got faster?",
        ],
      },
      {
        id: "backend",
        title: "Backend services and APIs",
        problem: "TODO: which system or workflow needed a backend, and what was wrong before?",
        role: "I developed backend services and REST APIs, and implemented authentication, state management and API integrations.",
        stack: "TODO: which tools did this work use?",
        result: ["TODO: what could users or the team do once it shipped?"],
      },
      {
        id: "cloud",
        title: "Cloud deployments and performance",
        problem: "TODO: what was slow, manual or unreliable about releases or the apps?",
        role: "I managed cloud deployments and CI/CD workflows, and optimized application performance for production.",
        stack: "TODO: which tools did this work use?",
        result: ["TODO: what changed in release time, uptime or load time?"],
      },
    ],
  },
];
