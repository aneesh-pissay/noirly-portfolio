import { renderOgCard, OG_SIZE } from "@/lib/og-card";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return renderOgCard({
    eyebrow: "5+ years building web and mobile apps",
    title: profile.title,
    description: profile.description,
  });
}
