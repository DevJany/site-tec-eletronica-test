import { CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  const highlights = [
    "Mais de 10 anos de experiência",
    "Técnico qualificado e certificado",
    "Atendimento em João Pessoa e região",
    "Garantia em todos os serviços",
    "Orçamento sem compromisso",
    "Atendimento rápido e eficiente",
  ];

  return (
    <section id="sobre" className="py-20 bg-muted/30">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 md:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/about.jpg"
                alt="Técnico profissional"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 md:order-2">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Sobre o Profissional
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground">
              <p>
                A <span className="font-semibold text-foreground">Servitec</span> é uma
                microempresa especializada em serviços de eletricidade e eletrônica, oferecendo
                soluções completas para residências e empresas em João Pessoa - PB.
              </p>
              <p>
                Com uma trajetória sólida no mercado, nosso compromisso é entregar serviços de
                excelência, priorizando a segurança, a qualidade e a satisfação de nossos
                clientes. Utilizamos equipamentos modernos e seguimos rigorosamente as normas
                técnicas vigentes.
              </p>
              <p>
                Nossa equipe está preparada para atender desde pequenos reparos até projetos
                complexos de instalação elétrica e manutenção de equipamentos eletrônicos.
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground font-medium">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
