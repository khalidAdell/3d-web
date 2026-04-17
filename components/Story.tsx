"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const storyLines = [
  "It rests in the hand with the calm of an object that already understands silence.",
  "Before the first sentence arrives, its weight sets the pace and lets the room slow down.",
  "Then thought becomes ink, and ink becomes something worth keeping.",
];

export function Story() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const lines = gsap.utils.toArray<HTMLElement>("[data-story-line]");

      lines.forEach((line, index) => {
        gsap.fromTo(
          line,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 82%",
            },
            delay: index * 0.08,
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="section-shell">
        <div className="gold-line mb-8" />
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-[var(--color-accent)]">Story</p>
            <h2 className="font-heading mt-4 text-4xl leading-none text-[#f7efdf] sm:text-6xl">
              A tool for pages that begin as whispers.
            </h2>
          </div>

          <div className="space-y-8">
            {storyLines.map((line) => (
              <p
                key={line}
                data-story-line
                className="font-heading text-3xl leading-tight text-[rgba(248,240,228,0.92)] sm:text-4xl"
              >
                {line}
              </p>
            ))}
            <p className="max-w-xl pt-4 text-sm leading-7 text-[var(--color-muted)] sm:text-base">
              Echo Pen is presented here as a cinematic study in restraint: slower scroll,
              warmer contrast, textured surfaces, and motion that never competes with the
              object itself.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
