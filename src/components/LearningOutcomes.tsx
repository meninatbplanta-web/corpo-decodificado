import { CheckCircle2 } from "lucide-react";

const outcomes = [
  "Identificar dores emocionais escondidas no corpo",
  "Perceber mentiras e inseguranças em gestos simples",
  "Usar a Leitura Corporal para melhorar atendimentos terapêuticos",
  "Ler expressões, posturas e padrões que o inconsciente revela",
  "Desenvolver autoconhecimento e afinar sua percepção"
];

export const LearningOutcomes = () => {
  return (
    <section className="py-16 md:py-20 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          🔍 VOCÊ VAI APRENDER A…
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {outcomes.map((outcome, index) => (
            <div 
              key={index} 
              className="flex items-start gap-4 p-6 bg-secondary/50 rounded-xl hover:shadow-soft transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <p className="text-foreground font-medium">{outcome}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
