import { Sprout, ChartNoAxesCombined, GraduationCap, Brain, Code, ShieldUser } from "lucide-react";
import { content } from "@/constants/content";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import ScrollReveal from "@/components/ScrollReveal";

const icons = [Sprout, ChartNoAxesCombined, GraduationCap, Brain, Code, ShieldUser];

export default function Services() {
  return (
    <section id="servicios" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <h2 className="mb-4 text-center text-3xl font-bold text-primary md:text-4xl">
            {content.services.title}
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-lg text-gray-600">
            {content.services.subtitle}
          </p>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.services.items.map((service, index) => (
            <ScrollReveal
              key={index}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group h-full border-2 border-primary/10 shadow-md transition-all duration-300 hover:bg-accent/90 hover:shadow-lg">
                <CardHeader>
                  {(() => { const Icon = icons[index]; return <Icon size={32} className="mb-2 text-primary transition-colors duration-300 group-hover:text-primary" />; })()}
                  <CardTitle className="text-xl font-bold text-primary transition-colors duration-300 group-hover:text-primary">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-base leading-relaxed text-gray-600 transition-colors duration-300 group-hover:text-primary/70">
                    {service.description}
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
