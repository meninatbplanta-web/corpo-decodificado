import { Card, CardContent } from "@/components/ui/card";
import { Users, Video, Brain, FileText, TrendingUp } from "lucide-react";

const bonuses = [
  {
    icon: Users,
    title: "Comunidade de Terapeutas Analistas",
    description: "Um espaço exclusivo para troca de experiências, estudos de casos e apoio entre terapeutas que vivem o mesmo propósito de cura e evolução."
  },
  {
    icon: Video,
    title: "Encontros Quinzenais com a Pri",
    description: "A cada 15 dias, participe de mentorias em grupo para tirar dúvidas, aprofundar aprendizados e fortalecer sua prática terapêutica."
  },
  {
    icon: Brain,
    title: "Formação em Psicossomática",
    description: "Aprenda a identificar as causas emocionais por trás das doenças físicas e a conduzir processos de cura com base na relação entre corpo e mente."
  },
  {
    icon: FileText,
    title: "Guia ilustrado de Sinais Corporais (PDF)",
    description: "Material visual e explicativo para você consultar os principais sintomas físicos e suas possíveis raízes emocionais. Disponível comprando no cartão ou à vista.",
    highlight: true
  },
  {
    icon: TrendingUp,
    title: "Mentoria Instagram & TikTok com Jessica Cardoso",
    description: "Encontros com a estrategista de conteúdo da Pri para aprender a criar conteúdos que atraem e conectam com clientes todos os dias."
  }
];

export const BonusSection = () => {
  return (
    <section className="py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          BÔNUS EXCLUSIVOS
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Além da formação completa, você recebe acesso a recursos exclusivos para acelerar sua jornada
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {bonuses.map((bonus, index) => {
            const Icon = bonus.icon;
            return (
              <Card 
                key={index} 
                className={`hover:shadow-medium transition-all duration-300 animate-fade-in ${
                  bonus.highlight ? 'border-accent border-2' : ''
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-foreground">{bonus.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{bonus.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
