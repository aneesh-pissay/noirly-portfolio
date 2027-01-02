/** A link on the first mention of `label` in a text. `name` is what screen readers say when the label alone is unclear. */
export interface TextLink {
  label: string;
  url: string;
  name?: string;
}

/** One area of the work, in the first person. Say only what is true and can be backed up in an interview. */
export interface WorkArea {
  title: string;
  text: string;
  /** In the order they appear in the text. */
  links?: TextLink[];
}

export interface WorkExperience {
  role: string;
  company: string;
  /** The company's website, linked from its name. */
  url: string;
  period: string;
  areas: WorkArea[];
}

export const workExperience: WorkExperience[] = [
  {
    role: "Full Stack Developer",
    company: "Cloudsight Nexus",
    url: "https://cloudsightnexus.com/",
    period: "September 2021 – Present",
    areas: [
      {
        title: "Web and mobile apps",
        text: "I build web and mobile apps with React, Next.js, React Native and TypeScript. I also create the reusable component libraries that speed up development. The product I've worked on most is VitalMinds, a cognitive wellness app that is live on Android and iOS. I built all six of its sessions end to end, from the game screens and scoring to the API that saves the results.",
        links: [
          { label: "VitalMinds", url: "https://vitalminds.cloudsightnexus.com/" },
          {
            label: "Android",
            url: "https://play.google.com/store/apps/details?id=com.vitalmind",
            name: "Android app on Google Play",
          },
          {
            label: "iOS",
            url: "https://apps.apple.com/us/app/vitalminds/id6759819496",
            name: "iOS app on the App Store",
          },
        ],
      },
      {
        title: "Backend and APIs",
        text: "I build the Node.js services and REST APIs behind those apps, including authentication and API integrations.",
      },
      {
        title: "Cloud and performance",
        text: "I run the cloud deployments and CI/CD pipelines with Docker and AWS, and improve how the apps perform in production.",
      },
    ],
  },
];
