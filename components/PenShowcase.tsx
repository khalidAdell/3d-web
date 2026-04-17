import { PenScene } from "@/components/PenScene";

export function PenShowcase() {
  return (
    <section className="relative py-20 sm:py-28">
      <div className="section-shell">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--color-accent)]">
            Interactive Detail
          </p>
          <h2 className="font-heading mt-4 text-4xl leading-none text-[#f7efdf] sm:text-6xl">
            A silhouette in motion, calibrated to the scroll of a thought.
          </h2>
          <p className="mt-5 text-sm leading-7 text-[var(--color-muted)] sm:text-base">
            Scroll through the frame and the pen responds with a restrained turn, subtle tilt,
            and polished reflections shaped by a studio HDRI.
          </p>
        </div>

        <div className="relative h-[100svh]">
          <PenScene mode="interactive" className="h-screen" />

          <div className="pointer-events-none absolute inset-x-0 top-[8svh] z-10 flex justify-between gap-4">
            <div className="max-w-sm rounded-[1.5rem] border border-white/10 bg-black/20 p-6 backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-accent)]">
                Scroll Response
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                The section pins while the pen turns, advances, and tilts with scroll progress.
              </p>
            </div>
            <div className="hidden rounded-[1.5rem] border border-white/10 bg-black/20 p-6 backdrop-blur-md md:block">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-accent)]">
                Mouse Response
              </p>
              <p className="mt-3 max-w-xs text-sm leading-7 text-[var(--color-muted)]">
                Pointer movement adds a live parallax offset on top of the scroll choreography.
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-[12svh] z-10 flex justify-end">
            <div className="max-w-sm rounded-[1.5rem] border border-white/10 bg-black/20 p-6 backdrop-blur-md">
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-accent)]">
                Studio Light
              </p>
              <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                Soft highlights and restrained reflections keep the scene dark, elegant, and
                tactile rather than flashy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
