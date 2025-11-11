import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CreditCard, FileText } from "lucide-react";

export const PaymentSection = () => {
  return (
    <section id="payment-section" className="py-16 md:py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
          ESCOLHA SUA FORMA DE PAGAMENTO
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Selecione a melhor opção para você e garanta seu acesso imediato
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="hover:shadow-medium transition-all duration-300 border-2 border-primary">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">CARTÃO DE CRÉDITO</h3>
                  <p className="text-sm text-muted-foreground">À vista ou parcelado</p>
                </div>
              </div>
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-primary">12x</span>
                  <span className="text-3xl font-bold text-primary">R$ 99,70</span>
                </div>
                <p className="text-muted-foreground text-sm mb-3">ou R$ 997 à vista</p>
                <div className="bg-accent/20 p-3 rounded-lg">
                  <p className="text-sm font-medium text-accent-foreground">
                    ✨ Inclui todos os bônus + Guia ilustrado em PDF
                  </p>
                </div>
              </div>
              <Button 
                variant="cta" 
                size="lg" 
                className="w-full"
                onClick={() => window.open('https://chk.eduzz.com/ct3bnfee', '_blank')}
              >
                PAGAR NO CARTÃO
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-medium transition-all duration-300">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">BOLETO</h3>
                  <p className="text-sm text-muted-foreground">Parcelado em até 6x</p>
                </div>
              </div>
              <div className="mb-6">
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold text-primary">6x</span>
                  <span className="text-3xl font-bold text-primary">R$ 199,70</span>
                </div>
                <p className="text-muted-foreground text-sm mb-3">Total: R$ 1.198,20</p>
                <div className="bg-muted p-3 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Inclui todos os bônus da formação
                  </p>
                </div>
              </div>
              <Button 
                variant="accent" 
                size="lg" 
                className="w-full"
                onClick={() => window.open('https://pague.lia.com.br/unipensi/oferta?offer_id=301d209e-9aa9-47f5-b252-f5e862ce6cee', '_blank')}
              >
                PAGAR NO BOLETO
              </Button>
            </CardContent>
          </Card>
        </div>
        <p className="text-center text-sm text-muted-foreground mt-8">
          🔒 Os seus dados estão 100% seguros
        </p>
      </div>
    </section>
  );
};
