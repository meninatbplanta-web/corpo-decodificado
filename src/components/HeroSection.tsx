import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-therapy.jpg";

export const HeroSection = () => {
  const scrollToPayment = () => {
    document.getElementById('payment-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-hero py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="animate-fade-in">
            <div className="inline-block mb-4 px-4 py-2 bg-accent/20 rounded-full text-sm font-medium text-accent-foreground">
              OFERTA PARA ALUNOS - TERMINA A QUALQUER MOMENTO
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Formação Terapeuta Analista Corporal
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed">
              Aprenda a ler sinais, gestos e microexpressões para identificar padrões emocionais, 
              conduzir processos com segurança e viver de análise corporal.
            </p>
            <div className="bg-card/95 backdrop-blur-sm p-6 rounded-2xl shadow-medium mb-8">
              <p className="text-sm text-muted-foreground mb-2">A ferramenta que faltava na sua jornada terapêutica e de autoconhecimento</p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
                <span className="text-2xl font-bold text-destructive line-through">R$ 3.500</span>
                <span className="text-4xl font-bold text-primary">12x de R$ 99,70</span>
              </div>
              <p className="text-sm text-muted-foreground">ou R$ 997 à vista no cartão</p>
            </div>
            <Button 
              size="xl" 
              variant="cta" 
              onClick={scrollToPayment}
              className="w-full sm:w-auto"
            >
              GARANTIR MEU DESCONTO
            </Button>
          </div>
          <div className="relative animate-fade-in lg:order-last">
            <div className="rounded-2xl overflow-hidden shadow-medium">
              <img 
                src={heroImage} 
                alt="Formação em Terapia Corporal - Aprenda análise corporal profissional" 
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
