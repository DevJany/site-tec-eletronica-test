import { Button } from "@/components/ui/button";
import { MapPin, ExternalLink } from "lucide-react";

export default function LocationSection() {
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63476.64209447969!2d-34.90091!3d-7.11532!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ace839019aa3d7%3A0x5c0d6f0c0c0c0c0c!2sJo%C3%A3o%20Pessoa%2C%20PB!5e0!3m2!1spt-BR!2sbr!4v1234567890";
  
  const openGoogleMaps = () => {
    window.open("https://www.google.com/maps/place/João+Pessoa,+PB", "_blank");
  };

  return (
    <section id="localizacao" className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Localização
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Atendemos João Pessoa e região metropolitana com rapidez e eficiência.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Map */}
          <div className="order-2 lg:order-1">
            <div className="relative w-full h-[400px] rounded-lg overflow-hidden shadow-lg">
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Servitec"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-2">
                  Área de Atendimento
                </h3>
                <p className="text-lg text-muted-foreground">
                  João Pessoa - PB e região metropolitana
                </p>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-6 space-y-4">
              <h4 className="text-xl font-semibold text-foreground">
                Bairros Atendidos
              </h4>
              <p className="text-muted-foreground">
                Atendemos todos os bairros de João Pessoa, incluindo Manaíra, Tambaú, 
                Cabo Branco, Bessa, Bancários, Mangabeira, Centro e demais regiões da cidade.
              </p>
              <p className="text-muted-foreground">
                Também realizamos atendimentos em cidades próximas como Bayeux, Santa Rita, 
                Cabedelo e Conde.
              </p>
            </div>

            <Button
              size="lg"
              onClick={openGoogleMaps}
              className="w-full sm:w-auto"
            >
              <ExternalLink className="mr-2 h-5 w-5" />
              Abrir no Google Maps
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
