export interface BuildingItem {
  name: string;
  /** One line on what it is. */
  line: string;
  /** A real screenshot in public/building, 1280x720. */
  image: string;
  imageAlt: string;
  /** Three or four main tools, each in that product's own package.json. */
  tags: string[];
}

/** "Currently building" on the home page: two items at most, no links while they are unfinished. */
export const building: BuildingItem[] = [
  {
    name: "Noirly Flow",
    line: "A task app for teams, with shared workspaces, boards and realtime updates.",
    image: "/building/noirly-flow.webp",
    imageAlt: "A Noirly Flow board with task cards in the In progress and Done columns",
    tags: ["Next.js", "TypeScript", "MongoDB", "AWS S3"],
  },
  {
    name: "Noirly AlgoLab",
    line: "A learning app that runs algorithms step by step next to the matching code.",
    image: "/building/noirly-algolab.webp",
    imageAlt: "Noirly AlgoLab showing a bubble sort step beside the line of code it runs",
    tags: ["Next.js", "TypeScript", "MongoDB", "Framer Motion"],
  },
];
