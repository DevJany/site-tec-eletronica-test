import { useState } from "react";

const portfolioItems = [
  {
    image: "/portfolio1.jpg",
    title: "Instalação de Quadro Elétrico",
  },
  {
    image: "/portfolio2.jpg",
    title: "Manutenção de Painel Elétrico",
  },
  {
    image: "/portfolio3.jpg",
    title: "Reparo em Sistema Residencial",
  },
  {
    image: "/portfolio4.jpg",
    title: "Instalação Elétrica Completa",
  },
  {
    image: "/portfolio5.jpg",
    title: "Reparo de Equipamentos Eletrônicos",
  },
  {
    image: "/portfolio6.jpg",
    title: "Manutenção de Eletrônicos",
  },
];

export default function PortfolioSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="portfolio" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Portfólio
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Confira alguns dos nossos trabalhos realizados com qualidade e profissionalismo.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              {/* Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent flex items-end transition-opacity duration-300 ${
                  hoveredIndex === index ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              >
                <div className="p-6 w-full">
                  <h3 className="text-xl font-semibold text-foreground">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
