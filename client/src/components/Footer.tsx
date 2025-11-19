import { Button } from "@/components/ui/button";
import { Instagram, Phone, ArrowUp } from "lucide-react";
import { APP_LOGO } from "@/const";

export default function Footer() {
  const whatsappNumber = "5583999999999";
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Olá! Gostaria de mais informações.");
    window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
  };

  const handleInstagramClick = () => {
    window.open("https://www.instagram.com/servitec.jp", "_blank");
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img src={APP_LOGO} alt="Servitec" className="h-12 w-12 object-contain" />
              <span className="text-xl font-bold text-foreground">Servitec</span>
            </div>
            <p className="text-muted-foreground">
              Soluções profissionais em eletricidade e eletrônica em João Pessoa - PB.
              Qualidade e segurança em cada serviço.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Contato</h3>
            <div className="space-y-2 text-muted-foreground">
              <p>João Pessoa - PB</p>
              <p>Telefone: (83) 9 9999-9999</p>
              <p>E-mail: contato@servitec.com.br</p>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Redes Sociais</h3>
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="icon"
                onClick={handleInstagramClick}
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={handleWhatsAppClick}
                aria-label="WhatsApp"
              >
                <Phone className="h-5 w-5" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Siga-nos no Instagram: <span className="font-semibold">@servitec.jp</span>
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            © {currentYear} Servitec. Todos os direitos reservados.
          </p>
          
          <Button
            variant="outline"
            size="sm"
            onClick={scrollToTop}
            className="gap-2"
          >
            <ArrowUp className="h-4 w-4" />
            Voltar ao topo
          </Button>
        </div>
      </div>
    </footer>
  );
}
