export interface BuildingItem {
  name: string;
  /** One line on what it is. */
  line: string;
  /** A real screenshot in public/building, 1280x720. */
  image: string;
  imageAlt: string;
}

/** "Currently building" on the home page: two items at most, no links while they are unfinished. */
export const building: BuildingItem[] = [
  {
    name: "Noirly Flow",
    line: "A task app for teams, with shared workspaces, roles and boards that update live. I built it end to end, including the OpenID Connect service that signs people in.",
    image: "/building/noirly-flow.webp",
    imageAlt: "A Noirly Flow board with tasks sorted into columns",
  },
  {
    name: "Noirly AlgoLab",
    line: "A learning app for people who memorize algorithms and then get stuck on new problems. Each lesson runs one step by step beside its code, then checks understanding with a quiz.",
    image: "/building/noirly-algolab.webp",
    imageAlt: "The Noirly AlgoLab home page",
  },
];
