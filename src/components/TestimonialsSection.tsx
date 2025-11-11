import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria Silva",
    role: "Terapeuta Holística",
    text: "A formação mudou completamente minha forma de atender. Agora consigo identificar padrões que antes passavam despercebidos."
  },
  {
    name: "João Santos",
    role: "Psicólogo",
    text: "Metodologia clara e muito aplicável. Os encontros com a Pri são incríveis para tirar dúvidas e evoluir constantemente."
  },
  {
    name: "Ana Costa",
    role: "Coach",
    text: "Investimento que valeu cada centavo. A comunidade é muito acolhedora e os materiais são de altíssima qualidade."
  }
];

export const TestimonialsSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          O QUE OS ALUNOS DIZEM
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-medium transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
