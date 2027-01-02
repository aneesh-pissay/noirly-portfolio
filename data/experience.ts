/** One area of the work, in the first person. Say only what is true and can be backed up in an interview. */
export interface WorkArea {
  title: string;
  text: string;
}

export interface WorkExperience {
  role: string;
  company: string;
  period: string;
  areas: WorkArea[];
}

export const workExperience: WorkExperience[] = [
  {
    role: "Full Stack Developer",
    company: "Cloudsight Nexus",
    period: "September 2021 – Present",
    areas: [
      {
        title: "Web and mobile apps",
        text: "I build web and mobile apps with React, Next.js, React Native and TypeScript, including reusable component libraries that speed up development.",
      },
      {
        title: "Backend and APIs",
        text: "I build backend services and REST APIs with Node.js, including authentication and API integrations.",
      },
      {
        title: "Cloud and performance",
        text: "I manage cloud deployments and CI/CD with Docker and AWS, and tune apps for production.",
      },
    ],
  },
];
