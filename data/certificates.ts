export interface Certificate {
  /** The course name, exactly as the certificate prints it. */
  course: string;
  /** The certificate itself, in public/certificates. */
  file: string;
}

/** Course completion certificates. These are not AWS Certification exams, so never label them "AWS Certified". */
export const certificates: { issuer: string; completed: string; items: Certificate[] } = {
  issuer: "AWS Training & Certification",
  completed: "December 2026",
  items: [
    { course: "Foundations of Prompt Engineering", file: "/certificates/aws-foundations-of-prompt-engineering.pdf" },
    { course: "Essentials of Prompt Engineering", file: "/certificates/aws-essentials-of-prompt-engineering.pdf" },
    { course: "Introduction to Generative AI - Art of the Possible", file: "/certificates/aws-introduction-to-generative-ai.pdf" },
  ],
};
