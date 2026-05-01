import { content } from "@/constants/content";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import ScrollReveal from "@/components/ScrollReveal";

export default function Methodology() {
  return (
    <section id="metodologia" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="mb-4 text-center text-3xl font-bold text-primary md:text-4xl">
            {content.methodology.title}
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-lg text-gray-600">
            {content.methodology.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {content.methodology.steps.map((step, index) => (
            <ScrollReveal
              key={index}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group h-full border-2 border-primary/10 shadow-md transition-all duration-300 hover:bg-accent/90 hover:shadow-lg">
                <CardHeader>
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-white">
                    {index + 1}
                  </div>
                  <CardTitle className="text-lg font-bold text-primary transition-colors duration-300 group-hover:text-primary">
                    {step.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-gray-600 transition-colors duration-300 group-hover:text-primary/70">
                    {step.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
