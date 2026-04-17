import { PenScene } from "@/components/PenScene";

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/assets/wooden-desk-dark.png')" }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(6,7,10,0.35),rgba(4,5,8,0.82)_65%,rgba(5,6,8,1))]" />
      <div className="film-grain" />

      <div className="section-shell relative flex min-h-screen flex-col justify-end pb-14 pt-24">
        <div className="absolute inset-x-0 top-[8svh] mx-auto h-[52svh] max-w-5xl">
          <PenScene mode="hero" className="h-full" />
        </div>

        <div className="relative z-10 max-w-3xl rounded-[2rem] border border-white/8 bg-black/18 p-6 backdrop-blur-sm sm:p-8">
          <p className="mb-5 text-xs uppercase tracking-[0.45em] text-[var(--color-muted)] sm:text-sm">
            Echo Pen
          </p>
          <h1 className="font-heading text-balance text-5xl leading-none font-semibold text-[#f8f0e4] sm:text-7xl lg:text-[7rem]">
            The pen that listens before you write.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--color-muted)] sm:text-lg">
            Crafted like a quiet instrument. Weighted, reflective, and cinematic in every
            angle, made for moments when thought arrives slower than light.
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-[var(--color-accent)] sm:text-sm">
            Move the mouse. Then scroll.
          </p>
        </div>
      </div>
    </section>
  );
}
