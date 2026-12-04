"use client";

import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { TextReveal, Reveal, SpotlightCard, Marquee, fadeUp } from "@noirly-dev/ui/motion";
import { profile as defaultProfile } from "@/data/profile";
import type { Profile } from "@/data/profile";

export function Hero({ profile = defaultProfile }: { profile?: Profile }) {
  const { heroStats, techChips, heroHighlights } = profile;

  return (
    <section id="home" className="relative">
      <div className="shell relative pt-16 pb-16 md:pt-20 lg:pt-24 lg:pb-20">
        {/* Masthead — the headline gets the full measure, so it sets on two
            lines instead of being squeezed into a column and towering. */}
        <Reveal variants={fadeUp} priority>
          <p className="eyebrow">{profile.badge}</p>
        </Reveal>

        <h1 className="hero-headline display-xl mt-6 max-w-[24ch]">
          <TextReveal
            text={profile.title}
            delay={0.08}
            priority
            className="display-xl block text-[var(--text)]"
          />
          {/* The two lines are separate block elements; without this the
              accessible name reads "ScalableWeb" as one word. */}{" "}
          <TextReveal
            text={profile.titleAccent}
            delay={0.08}
            priority
            className="display-xl block text-[var(--text-secondary)]"
          />
        </h1>

        {/* Both columns hang from the same top line — nothing is centred
            against a taller neighbour, so there is no dead space to fill. */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(19rem,24rem)] lg:gap-14">
          <div className="flex flex-col">
            <Reveal variants={fadeUp} delay={0.12} priority>
              <p className="lede">{profile.description}</p>
            </Reveal>

            <Reveal variants={fadeUp} delay={0.16} priority className="mt-8 flex flex-wrap gap-3">
              <Link href="/#work" className="btn btn-lg btn-solid">
                View work
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden />
              </Link>
              <Link href="/#contact" className="btn btn-lg btn-ghost">
                {profile.secondaryCta}
              </Link>
            </Reveal>
          </div>

          {/* Capability panel */}
          <Reveal variants={fadeUp} delay={0.16} priority className="w-full">
            <SpotlightCard animateIn={false} className="w-full">
              <div className="flex items-center justify-between border-b border-[var(--hairline)] px-5 py-3">
                <span className="mono-label">Core stack</span>
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--positive)]" aria-hidden />
                  <span className="mono-label">Available for work</span>
                </span>
              </div>

              <ul className="space-y-3 p-5">
                {heroHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check size={16} strokeWidth={1.5} aria-hidden className="mt-0.5 shrink-0 text-[var(--text-muted)]" />
                    <span className="copy">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-[var(--hairline)] px-5 py-4">
                <Marquee items={techChips} />
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        {/* Stats span the full measure — a horizontal rule of fact that closes
            the hero and squares off the ragged bottom of the two columns. */}
        <SpotlightCard animateIn={false} className="mt-12">
          <ul className="grid grid-cols-1 sm:grid-cols-3">
            {heroStats.map((stat) => (
              <li
                key={stat.label}
                className="border-t border-[var(--hairline)] px-5 py-5 first:border-t-0 sm:border-t-0 sm:border-l sm:first:border-l-0 sm:px-6 sm:py-6"
              >
                <p className="numeral text-[1.75rem] sm:text-[2rem]">{stat.value}</p>
                <p className="mono-label mt-2">{stat.label}</p>
              </li>
            ))}
          </ul>
        </SpotlightCard>
      </div>

    </section>
  );
}
