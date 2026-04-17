const features = [
  {
    title: "Writes Effortlessly",
    body: "Balanced weight and quiet glide turn every line into a continuous motion rather than a push.",
  },
  {
    title: "Feels Timeless",
    body: "Dark metallic surfaces, warm undertones, and a silhouette designed to age with restraint.",
  },
  {
    title: "Captures Thoughts",
    body: "For notes, fragments, and private drafts that deserve a tool with presence and patience.",
  },
];

export function Features() {
  return (
    <section className="paper-texture relative py-20 sm:py-28">
      <div className="section-shell relative">
        <div className="gold-line mb-8" />
        <div className="mb-10 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--color-accent)]">
            Features
          </p>
          <h2 className="font-heading mt-4 text-4xl leading-none text-[#f7efdf] sm:text-5xl">
            Built for handwriting that wants more atmosphere.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="hero-shadow rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.03))] p-7 backdrop-blur-sm"
            >
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--color-accent)]">
                Echo
              </p>
              <h3 className="font-heading mt-6 text-3xl text-[#f6ecdd]">{feature.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
