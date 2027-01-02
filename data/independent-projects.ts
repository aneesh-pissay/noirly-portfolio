export interface IndependentProject {
  name: string;
  text: string;
  liveUrl: string;
  repoUrl: string;
}

/** My own builds, shown after the experience so paid work and personal work stay separate.
 *  Name only what the repository really uses. */
export const independentProjects: IndependentProject[] = [
  {
    name: "Noirly Flow",
    text: "A task and project manager for individuals and teams, with boards, calendars and role-based access. Built with Next.js, Node.js and MongoDB, with private file storage on Cloudflare R2.",
    liveUrl: "https://noirly.flow.aneesh-pissay.in/",
    repoUrl: "https://github.com/aneesh-pissay/noirly-flow",
  },
  {
    name: "Noirly Ledger",
    text: "A finance app for personal budgets and shared team budgets, with expense approvals and receipts. Built with Next.js, Node.js and MongoDB, with receipts stored on Cloudflare R2.",
    liveUrl: "https://noirly.ledger.aneesh-pissay.in/",
    repoUrl: "https://github.com/aneesh-pissay/noirly-ledger",
  },
];
