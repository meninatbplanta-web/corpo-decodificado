import { Button } from "@/components/ui/button";

export const CTASection = () => {
  const scrollToPayment = () => {
    document.getElementById('payment-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-hero">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6">
          PRONTO PARA DESVENDAR OS SINAIS DO CORPO?
        </h2>
        <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
          A sua jornada começa agora. Clique no botão abaixo e ative seu acesso ao Código do Corpo.
        </p>
        <Button 
          size="xl" 
          variant="cta"
          onClick={scrollToPayment}
          className="text-lg px-12"
        >
          GARANTIR MEU DESCONTO
        </Button>
        <p className="text-primary-foreground/80 text-sm mt-6">
          🔒 Os seus dados estão 100% seguros
        </p>
      </div>
    </section>
  );
};
