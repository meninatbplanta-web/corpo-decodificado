import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

const included = [
  "Acesso imediato à plataforma",
  "Aulas gravadas, diretas, com linguagem acessível e profunda",
  "Metodologia 100% aplicada e descomplicada",
  "Suporte direto por e-mail ou WhatsApp",
  "Acesso por 1 ano completo para estudar no seu ritmo",
  "Certificado de Formação em Analista Corporal Sistêmico",
  "Todos os bônus exclusivos incluídos"
];

export const IncludedSection = () => {
  return (
    <section className="py-16 md:py-20 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          O QUE VOCÊ RECEBE AO ENTRAR NO CÓDIGO DO CORPO
        </h2>
        <Card className="max-w-3xl mx-auto shadow-medium">
          <CardContent className="p-8">
            <div className="space-y-4">
              {included.map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-secondary/50 transition-all duration-300"
                >
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground font-medium">{item}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
