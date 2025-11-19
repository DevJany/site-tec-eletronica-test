# Servitec - Site Profissional

Site institucional completo para a microempresa **Servitec**, especializada em serviços de eletricidade e eletrônica em João Pessoa - PB.

## 🎯 Sobre o Projeto

Este é um site single page (SPA) desenvolvido com React 19, Tailwind CSS 4 e shadcn/ui, oferecendo uma experiência moderna, responsiva e profissional para apresentar os serviços da Servitec.

## ✨ Funcionalidades

### Seções do Site

1. **Hero (Banner Inicial)**
   - Título e subtítulo impactantes
   - Botões de ação para WhatsApp e agendamento
   - Imagem de fundo profissional
   - Design full-height responsivo

2. **Sobre o Profissional**
   - Apresentação da empresa e do técnico
   - Destaques de experiência e qualificações
   - Layout responsivo (2 colunas desktop, 1 coluna mobile)
   - Imagem ilustrativa

3. **Serviços**
   - 6 cards de serviços profissionais:
     - Instalações Elétricas
     - Manutenção Residencial
     - Consertos Eletrônicos
     - Serviços em TVs e Equipamentos
     - Automação Residencial
     - Consultoria Técnica
   - Botão de contato via WhatsApp em cada card
   - Grid responsivo

4. **Portfólio**
   - Galeria com 6 imagens de trabalhos realizados
   - Efeito hover elegante
   - Títulos descritivos
   - Layout em grid responsivo

5. **Localização**
   - Mapa do Google Maps integrado
   - Informações sobre área de atendimento
   - Botão para abrir no Google Maps
   - Descrição dos bairros atendidos

6. **Contato e Agendamento**
   - Formulário integrado com FormSubmit
   - Campos: Nome, E-mail, Telefone, Tipo de Serviço, Mensagem
   - Validação de campos
   - Feedback visual de envio
   - Informações de contato adicionais
   - Link direto para WhatsApp

### Funcionalidades Interativas

- **Navbar Fixa**: Navegação sempre acessível com links âncora
- **Modo Claro/Escuro**: Alternância de tema com persistência
- **Menu Mobile**: Menu responsivo para dispositivos móveis
- **Smooth Scroll**: Navegação suave entre seções
- **Integração WhatsApp**: Links diretos com mensagens pré-formatadas
- **Rodapé Completo**: Informações da empresa e redes sociais
- **Botão "Voltar ao Topo"**: Navegação rápida

## 🎨 Design

- **Cores**: Azul elétrico (primary) e amarelo (accent) para identidade profissional
- **Tipografia**: Fontes legíveis e hierarquia clara
- **Responsividade**: Design mobile-first totalmente responsivo
- **Acessibilidade**: Contraste adequado e navegação por teclado
- **Animações**: Transições suaves e efeitos hover elegantes

## 🛠️ Tecnologias Utilizadas

- **React 19**: Framework JavaScript moderno
- **TypeScript**: Tipagem estática para maior segurança
- **Tailwind CSS 4**: Framework CSS utility-first
- **shadcn/ui**: Componentes UI de alta qualidade
- **Vite**: Build tool rápido e moderno
- **Wouter**: Roteamento leve para React
- **Lucide React**: Ícones modernos e consistentes
- **FormSubmit**: Serviço de formulários sem backend
- **Vitest**: Framework de testes unitários

## 📝 Configurações Importantes

### WhatsApp

O número de WhatsApp está configurado como `5583999999999` (exemplo). Para atualizar:

1. Abra os arquivos de componentes:
   - `client/src/components/HeroSection.tsx`
   - `client/src/components/ServicesSection.tsx`
   - `client/src/components/ContactSection.tsx`
   - `client/src/components/Footer.tsx`

2. Substitua `5583999999999` pelo número real no formato: `55DDDNUMERO`

### FormSubmit

O formulário de contato está configurado para usar FormSubmit. Para ativar:

1. Abra `client/src/components/ContactSection.tsx`
2. Na linha do `action` do formulário, substitua `seu-email@exemplo.com` pelo e-mail real
3. O FormSubmit enviará um e-mail de confirmação na primeira vez

### Google Maps

O mapa está configurado com coordenadas de João Pessoa. Para personalizar:

1. Acesse [Google Maps](https://www.google.com/maps)
2. Encontre o local desejado
3. Clique em "Compartilhar" > "Incorporar um mapa"
4. Copie o código iframe
5. Substitua a URL em `client/src/components/LocationSection.tsx`

### Logo e Favicon

- **Logo no site**: Atualizado automaticamente via `client/src/const.ts` (já configurado com `/logo.jpg`)
- **Favicon**: Deve ser atualizado manualmente na interface de gerenciamento (Settings > General)

## 🚀 Como Usar

### Desenvolvimento

```bash
pnpm dev
```

O site estará disponível em `http://localhost:3000`

### Testes

```bash
pnpm test
```

### Build para Produção

```bash
pnpm build
```

### Preview da Build

```bash
pnpm preview
```

## 📱 Responsividade

O site foi desenvolvido com abordagem mobile-first e é totalmente responsivo em:

- **Mobile**: 320px - 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px+

## ♿ Acessibilidade

- Contraste de cores adequado (WCAG AA)
- Navegação por teclado funcional
- Labels descritivos em formulários
- Textos alternativos em imagens
- Foco visível em elementos interativos

## 📄 Estrutura de Arquivos

```
client/
├── public/              # Arquivos estáticos (imagens, logo)
├── src/
│   ├── components/      # Componentes React
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── PortfolioSection.tsx
│   │   ├── LocationSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   ├── pages/          # Páginas
│   │   └── Home.tsx
│   ├── contexts/       # Contextos React (ThemeContext)
│   ├── __tests__/      # Testes unitários
│   └── index.css       # Estilos globais e tema
```

## 🔧 Manutenção

### Atualizar Conteúdo

- **Textos**: Edite diretamente nos componentes em `client/src/components/`
- **Imagens**: Substitua os arquivos em `client/public/` mantendo os mesmos nomes
- **Serviços**: Edite o array `services` em `ServicesSection.tsx`
- **Portfólio**: Edite o array `portfolioItems` em `PortfolioSection.tsx`

### Adicionar Novos Serviços

1. Abra `client/src/components/ServicesSection.tsx`
2. Adicione um novo objeto no array `services`
3. Escolha um ícone do [Lucide Icons](https://lucide.dev/)

### Personalizar Cores

Edite as variáveis CSS em `client/src/index.css`:

- `--primary`: Cor principal (azul elétrico)
- `--accent`: Cor de destaque (amarelo)
- `--background`: Cor de fundo
- `--foreground`: Cor do texto

## 📞 Suporte

Para dúvidas ou suporte técnico sobre o site, entre em contato através dos canais da Servitec.

---

**Desenvolvido com ❤️ para Servitec - Soluções em Eletricidade e Eletrônica**
