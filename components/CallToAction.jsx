import { content } from "@/constants/content";
import ContactButton from "@/components/ContactButton";
import ScrollReveal from "@/components/ScrollReveal";

export default function CallToAction() {
  return (
    <section id="contacto" className="bg-accent px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <ScrollReveal>
          <h2 className="mb-4 text-3xl font-bold text-primary md:text-4xl">
            {content.footerCta.title}
          </h2>
          <p className="mb-10 text-lg leading-relaxed text-primary/80">
            {content.footerCta.subtitle}
          </p>
          <ContactButton className="bg-primary text-white hover:bg-primary/90" />
        </ScrollReveal>
      </div>
    </section>
  );
}
