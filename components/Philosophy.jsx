import { content } from "@/constants/content";
import ScrollReveal from "@/components/ScrollReveal";

export default function Philosophy() {
  return (
    <section id="filosofia" className="bg-accent px-6 py-24">
      <div className="mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <div className="mb-4 inline-block h-1 w-16 bg-primary" />
        </ScrollReveal>

        <ScrollReveal>
          <blockquote className="mb-6 text-2xl italic leading-relaxed text-primary md:text-3xl">
            &ldquo;{content.philosophy.quote}&rdquo;
          </blockquote>
          <p className="mb-12 text-sm font-medium uppercase tracking-wider text-primary/70">
            {content.philosophy.verse}
          </p>
        </ScrollReveal>

        <ScrollReveal>
          <p className="text-lg leading-relaxed text-primary/80">
            {content.philosophy.vision}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
