import { Features } from "@/components/Features";
import { Hero } from "@/components/Hero";
import { PenShowcase } from "@/components/PenShowcase";
import { Story } from "@/components/Story";

export default function Home() {
  return (
    <main className="overflow-clip bg-[var(--color-bg)] text-[var(--color-text)]">
      <Hero />
      <PenShowcase />
      <Features />
      <Story />
    </main>
  );
}
