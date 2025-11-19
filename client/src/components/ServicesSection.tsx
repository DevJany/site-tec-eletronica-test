import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Zap, Wrench, Tv, Home, Cpu, FileText } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Instalações Elétricas",
    description: "Projetos e instalações elétricas residenciais e comerciais completas, seguindo todas as normas de segurança.",
  },
  {
    icon: Wrench,
    title: "Manutenção Residencial",
    description: "Manutenção preventiva e corretiva de sistemas elétricos, troca de disjuntores, tomadas e interruptores.",
  },
  {
    icon: Tv,
    title: "Consertos Eletrônicos",
    description: "Reparo de equipamentos eletrônicos diversos, diagnóstico preciso e soluções eficientes.",
  },
  {
    icon: Home,
    title: "Serviços em TVs e Equipamentos",
    description: "Manutenção e reparo de televisores, aparelhos de som, e outros equipamentos eletrônicos.",
  },
  {
    icon: Cpu,
    title: "Automação Residencial",
    description: "Instalação de sistemas de automação, iluminação inteligente e controles automatizados.",
  },
  {
    icon: FileText,
    title: "Consultoria Técnica",
    description: "Assessoria técnica especializada, laudos, projetos elétricos e orientações profissionais.",
  },
];

export default function ServicesSection() {
  const whatsappNumber = "5583999999999";

  const handleServiceClick = (serviceName: string) => {
    const message = encodeURIComponent(`Olá! Gostaria de solicitar o serviço: ${serviceName}`);
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  return (
    <section id="servicos" className="py-20 bg-background">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Nossos Serviços
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Oferecemos uma ampla gama de serviços especializados em eletricidade e eletrônica
            para atender todas as suas necessidades.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => handleServiceClick(service.title)}
                  >
                    Solicitar via WhatsApp
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
