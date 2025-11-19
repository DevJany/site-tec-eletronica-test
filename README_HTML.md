# Servitec - Site HTML/CSS/JS Puro

Site institucional completo para a **Servitec**, especializada em serviços de eletricidade e eletrônica em João Pessoa - PB.

## 🎯 Tecnologias Utilizadas

Conforme solicitado, o site foi desenvolvido **exclusivamente** com:

- **HTML5** - Estrutura semântica e acessível
- **CSS3** - Estilização personalizada com variáveis CSS
- **JavaScript Puro (Vanilla JS)** - Funcionalidades interativas sem frameworks
- **Bootstrap 5.3.2** - Framework CSS via CDN
- **Bootstrap Icons 1.11.2** - Biblioteca de ícones via CDN
- **FormSubmit** - Serviço de formulários sem backend

## 📁 Estrutura de Arquivos

```
client/public/
├── index.html      # Página principal com todas as seções
├── styles.css      # Estilos personalizados
├── script.js       # JavaScript para interatividade
├── logo.jpg        # Logo da empresa
├── hero-bg.jpg     # Imagem de fundo do hero
├── about.jpg       # Imagem da seção sobre
├── portfolio1.jpg  # Imagem 1 do portfólio
├── portfolio2.jpg  # Imagem 2 do portfólio
├── portfolio3.jpg  # Imagem 3 do portfólio
├── portfolio4.jpg  # Imagem 4 do portfólio
├── portfolio5.jpg  # Imagem 5 do portfólio
└── portfolio6.jpg  # Imagem 6 do portfólio
```

## ✨ Funcionalidades Implementadas

### Seções do Site

1. **Hero (Banner Inicial)**
   - Título e subtítulo impactantes
   - Botões de ação para WhatsApp e agendamento
   - Imagem de fundo com overlay
   - Indicador de scroll animado
   - Design full-height responsivo

2. **Sobre o Profissional**
   - Apresentação da empresa
   - Destaques de experiência e qualificações
   - Layout responsivo (2 colunas desktop, 1 coluna mobile)
   - Lista de diferenciais com ícones

3. **Nossos Serviços**
   - 6 cards de serviços profissionais:
     - Instalações Elétricas
     - Manutenção Residencial
     - Consertos Eletrônicos
     - Serviços em TVs e Equipamentos
     - Automação Residencial
     - Consultoria Técnica
   - Ícones Bootstrap Icons
   - Botão de contato via WhatsApp em cada card
   - Grid responsivo
   - Efeito hover nos cards

4. **Portfólio**
   - Galeria com 6 imagens de trabalhos realizados
   - Overlay com título ao passar o mouse
   - Efeito zoom nas imagens
   - Layout em grid responsivo

5. **Localização**
   - Mapa do Google Maps integrado (iframe)
   - Informações sobre área de atendimento
   - Botão para abrir no Google Maps
   - Descrição dos bairros atendidos
   - Ícones informativos

6. **Contato e Agendamento**
   - Formulário integrado com FormSubmit
   - Campos: Nome, E-mail, Telefone, Tipo de Serviço, Mensagem
   - Validação HTML5 nativa
   - Feedback visual de envio
   - Informações de contato adicionais
   - Link direto para WhatsApp
   - Horário de atendimento destacado

### Funcionalidades Interativas (JavaScript)

- **Navbar Fixa**: Navegação sempre acessível com efeito de fundo ao rolar
- **Modo Claro/Escuro**: Alternância de tema com persistência no localStorage
- **Menu Mobile**: Menu responsivo com collapse do Bootstrap
- **Smooth Scroll**: Navegação suave entre seções com links âncora
- **Integração WhatsApp**: Links diretos com mensagens pré-formatadas
- **Rodapé Completo**: Informações da empresa e redes sociais
- **Botão "Voltar ao Topo"**: Navegação rápida com smooth scroll
- **Animações de Entrada**: Fade-in ao rolar para cards e elementos
- **Ano Dinâmico**: Atualização automática do ano no rodapé
- **Fechar Menu ao Clicar Fora**: Melhoria de UX no mobile

## 🎨 Design e Estilização

### Paleta de Cores

**Modo Claro:**
- Primary: `#1e40af` (azul elétrico)
- Accent: `#fbbf24` (amarelo)
- Background: `#ffffff`
- Text: `#1f2937`

**Modo Escuro:**
- Primary: `#1e40af` (azul elétrico)
- Accent: `#fbbf24` (amarelo)
- Background: `#111827`
- Text: `#f9fafb`

### Características do Design

- **Tipografia**: System fonts para melhor performance
- **Responsividade**: Design mobile-first totalmente responsivo
- **Acessibilidade**: Contraste adequado e navegação por teclado
- **Animações**: Transições suaves e efeitos hover elegantes
- **Scrollbar Personalizada**: Estilização para navegadores Webkit

## 🚀 Como Usar

### Acesso ao Site

O site está hospedado e pode ser acessado diretamente através do servidor de desenvolvimento ou após publicação.

### Visualização Local

Para visualizar localmente, basta abrir o arquivo `index.html` em qualquer navegador moderno. Todas as dependências (Bootstrap e Bootstrap Icons) são carregadas via CDN.

## 📝 Configurações Importantes

### 1. WhatsApp

O número de WhatsApp está configurado no arquivo `script.js`:

```javascript
const WHATSAPP_NUMBER = '5583999999999'; // Substitua pelo número real
```

**Formato:** `55DDDNUMERO` (sem espaços, parênteses ou hífens)

**Exemplo:** Para (83) 9 9999-9999, use: `5583999999999`

**Locais onde o WhatsApp é usado:**
- Botão "Solicitar Orçamento" no Hero
- Botões "Solicitar via WhatsApp" nos cards de serviços
- Link "Enviar mensagem" na seção de contato
- Ícone do WhatsApp no rodapé

### 2. FormSubmit

O formulário de contato está configurado no arquivo `index.html`:

```html
<form action="https://formsubmit.co/seu-email@exemplo.com" method="POST">
```

**Para ativar:**

1. Substitua `seu-email@exemplo.com` pelo e-mail real onde deseja receber as mensagens
2. Na primeira vez, o FormSubmit enviará um e-mail de confirmação
3. Clique no link de confirmação para ativar o serviço
4. Após ativado, todos os envios do formulário chegarão no e-mail configurado

**Configurações incluídas:**
- `_captcha: false` - Desabilita captcha
- `_subject` - Assunto do e-mail personalizado
- `_honey` - Campo honeypot para proteção contra spam

### 3. Google Maps

O mapa está configurado com coordenadas de João Pessoa. Para personalizar:

1. Acesse [Google Maps](https://www.google.com/maps)
2. Encontre o local desejado
3. Clique em "Compartilhar" > "Incorporar um mapa"
4. Copie o código iframe
5. Substitua a URL do `src` no arquivo `index.html` (seção Localização)

**Localização atual:**
```html
<iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63476.64209447969!2d-34.90091!3d-7.11532..."></iframe>
```

### 4. Imagens

Todas as imagens devem estar no diretório `client/public/`:

- `logo.jpg` - Logo da empresa (40x40px recomendado)
- `hero-bg.jpg` - Imagem de fundo do hero (1920x1080px recomendado)
- `about.jpg` - Imagem da seção sobre (800x600px recomendado)
- `portfolio1.jpg` a `portfolio6.jpg` - Imagens do portfólio (800x600px recomendado)

**Para substituir imagens:**
1. Mantenha os mesmos nomes de arquivo, ou
2. Atualize as referências no `index.html` e `styles.css`

### 5. Redes Sociais

**Instagram:** Atualizar no rodapé (`index.html`):
```html
<a href="https://www.instagram.com/servitec.jp" target="_blank">
```

**Texto do rodapé:**
```html
<strong>@servitec.jp</strong>
```

## 🔧 Personalização

### Alterar Cores

Edite as variáveis CSS em `styles.css`:

```css
:root {
    --primary-color: #1e40af;  /* Cor principal */
    --accent-color: #fbbf24;   /* Cor de destaque */
    /* ... outras cores */
}
```

### Adicionar Novos Serviços

No arquivo `index.html`, na seção "Nossos Serviços", adicione um novo card:

```html
<div class="col-md-6 col-lg-4">
    <div class="card service-card h-100 shadow-sm">
        <div class="card-body">
            <div class="service-icon mb-3">
                <i class="bi bi-NOME-DO-ICONE"></i>
            </div>
            <h5 class="card-title fw-bold">Nome do Serviço</h5>
            <p class="card-text">Descrição do serviço...</p>
            <button class="btn btn-outline-primary w-100" 
                    onclick="abrirWhatsApp('Mensagem personalizada')">
                Solicitar via WhatsApp
            </button>
        </div>
    </div>
</div>
```

Escolha ícones em: [Bootstrap Icons](https://icons.getbootstrap.com/)

### Modificar Conteúdo

Todo o conteúdo está no arquivo `index.html`. Basta localizar a seção desejada e editar o texto diretamente.

## 📱 Responsividade

O site é totalmente responsivo e foi testado em:

- **Mobile**: 320px - 640px
- **Tablet**: 640px - 1024px
- **Desktop**: 1024px+

### Breakpoints do Bootstrap 5

- `xs`: < 576px
- `sm`: ≥ 576px
- `md`: ≥ 768px
- `lg`: ≥ 1024px
- `xl`: ≥ 1200px
- `xxl`: ≥ 1400px

## ♿ Acessibilidade

- ✅ Contraste de cores adequado (WCAG AA)
- ✅ Navegação por teclado funcional
- ✅ Labels descritivos em formulários
- ✅ Atributos `aria-label` em botões de ícone
- ✅ Estrutura semântica HTML5
- ✅ Foco visível em elementos interativos

## 🌐 Navegadores Suportados

- ✅ Chrome/Edge (últimas 2 versões)
- ✅ Firefox (últimas 2 versões)
- ✅ Safari (últimas 2 versões)
- ✅ Opera (últimas 2 versões)

## 📦 Dependências Externas (CDN)

```html
<!-- Bootstrap 5.3.2 CSS -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">

<!-- Bootstrap Icons 1.11.2 -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.2/font/bootstrap-icons.min.css">

<!-- Bootstrap 5.3.2 JS Bundle -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
```

## 🐛 Solução de Problemas

### O formulário não está enviando

1. Verifique se substituiu `seu-email@exemplo.com` pelo e-mail real
2. Confirme que clicou no link de ativação enviado pelo FormSubmit
3. Verifique a conexão com a internet
4. Abra o console do navegador (F12) para ver possíveis erros

### O WhatsApp não abre

1. Verifique se o número está no formato correto: `55DDDNUMERO`
2. Certifique-se de que não há espaços ou caracteres especiais
3. Teste em um dispositivo com WhatsApp instalado

### O modo escuro não está salvando

1. Verifique se o navegador permite localStorage
2. Limpe o cache do navegador
3. Teste em modo anônimo para descartar extensões

### As imagens não aparecem

1. Verifique se os arquivos de imagem estão no diretório `client/public/`
2. Confirme que os nomes dos arquivos correspondem aos referenciados no HTML
3. Verifique as permissões dos arquivos

## 📄 Licença

© 2025 Servitec. Todos os direitos reservados.

---

**Desenvolvido com HTML5, CSS3 e JavaScript Puro para Servitec - Soluções em Eletricidade e Eletrônica**
