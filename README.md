# InvStart — Seu Primeiro Passo nos Investimentos

## 📋 Sobre o Projeto

O InvStart é uma plataforma educacional completa sobre investimentos para iniciantes, desenvolvida com React e Tailwind CSS. O site oferece conteúdo educacional, ferramentas interativas e uma experiência de usuário moderna e responsiva.

## 🎯 Público-Alvo

Pessoas que querem começar a investir, mas não sabem por onde começar. Idade entre 18 e 45 anos.

## 🎨 Design

- **Paleta de Cores:**
  - Azul-marinho: #1B263B
  - Verde-claro: #A8DADC
  - Branco: #FFFFFF
  - Cinza-claro: #F1FAEE

- **Tipografia:** Inter, Montserrat, Open Sans
- **Estilo:** Moderno, confiável e acessível

## 🚀 Funcionalidades

### Páginas Principais
- **Página Inicial:** Hero section, benefícios, simulador e depoimentos
- **Sobre Nós:** Missão da empresa e parcerias
- **Conteúdo:** Artigos educacionais sobre investimentos
- **Ferramentas:** Simuladores e calculadoras financeiras
- **Planos:** Produtos e serviços oferecidos
- **Contato:** Formulário e informações de contato

### Ferramentas Interativas
- **Mini Simulador de Investimentos:** Calcula rendimento baseado em aportes mensais
- **Calculadora de Juros Compostos:** Demonstra o poder dos juros compostos
- **Simulador de Renda Fixa:** Para Tesouro Direto e CDB
- **Formulário de Contato:** Interface para comunicação com usuários

### Características Técnicas
- **Responsivo:** Funciona perfeitamente em desktop e mobile
- **Navegação SPA:** Single Page Application com navegação fluida
- **Componentes Reutilizáveis:** Arquitetura modular com React
- **Design System:** Uso do shadcn/ui para componentes consistentes
- **Animações:** Transições suaves e efeitos hover

## 🛠️ Tecnologias Utilizadas

- **Frontend:** React 18
- **Styling:** Tailwind CSS
- **Componentes:** shadcn/ui
- **Ícones:** Lucide React
- **Build Tool:** Vite
- **Package Manager:** pnpm

## 📦 Instalação e Execução

### Pré-requisitos
- Node.js 18+
- pnpm (recomendado) ou npm

### Passos para executar

1. **Clone ou extraia o projeto:**
   ```bash
   cd invstart
   ```

2. **Instale as dependências:**
   ```bash
   pnpm install
   # ou
   npm install
   ```

3. **Execute o servidor de desenvolvimento:**
   ```bash
   pnpm run dev
   # ou
   npm run dev
   ```

4. **Acesse no navegador:**
   ```
   http://localhost:5173
   ```

### Scripts Disponíveis

- `pnpm run dev` - Inicia o servidor de desenvolvimento
- `pnpm run build` - Gera build de produção
- `pnpm run preview` - Visualiza o build de produção
- `pnpm run lint` - Executa o linter

## 📁 Estrutura do Projeto

```
invstart/
├── public/
│   └── favicon.ico
├── src/
│   ├── assets/          # Imagens e ícones
│   ├── components/
│   │   └── ui/          # Componentes do shadcn/ui
│   ├── App.jsx          # Componente principal
│   ├── App.css          # Estilos personalizados
│   ├── index.css        # Estilos globais
│   └── main.jsx         # Ponto de entrada
├── index.html           # Template HTML
├── package.json         # Dependências e scripts
├── tailwind.config.js   # Configuração do Tailwind
├── vite.config.js       # Configuração do Vite
└── README.md           # Este arquivo
```

## 🎨 Componentes Principais

### Header
- Navegação responsiva
- Menu hambúrguer para mobile
- Logo e links para todas as páginas

### Hero Section
- Título principal com emoji
- Subtítulo explicativo
- Call-to-action principal
- Imagem ilustrativa

### Cards de Benefícios
- Ícones personalizados
- Efeitos hover
- Layout responsivo em grid

### Simulador de Investimentos
- Inputs para valor mensal e período
- Cálculo em tempo real
- Resultado destacado visualmente

### Footer
- Links organizados por categoria
- Informações de contato
- Links para redes sociais

## 📱 Responsividade

O site foi desenvolvido com abordagem mobile-first e é totalmente responsivo:

- **Mobile:** 320px - 768px
- **Tablet:** 768px - 1024px
- **Desktop:** 1024px+

### Breakpoints Principais
- `sm:` 640px
- `md:` 768px
- `lg:` 1024px
- `xl:` 1280px

## 🎯 SEO e Performance

### Meta Tags Implementadas
- Title otimizado
- Meta description
- Viewport para responsividade

### Palavras-chave Principais
- como começar a investir
- investimentos para iniciantes
- onde investir meu dinheiro
- tesouro direto para iniciantes

### Otimizações
- Imagens otimizadas
- CSS minificado em produção
- JavaScript otimizado pelo Vite
- Lazy loading implementado

## 🚀 Deploy

Para fazer deploy do projeto:

1. **Gere o build de produção:**
   ```bash
   pnpm run build
   ```

2. **A pasta `dist/` conterá os arquivos estáticos**

3. **Faça upload para seu provedor de hospedagem preferido:**
   - Netlify
   - Vercel
   - GitHub Pages
   - Qualquer servidor web estático

## 🔧 Personalização

### Cores
As cores podem ser alteradas no arquivo `src/App.css` nas variáveis CSS:
```css
:root {
  --navy-blue: #1B263B;
  --light-green: #A8DADC;
  --white: #FFFFFF;
  --light-gray: #F1FAEE;
}
```

### Conteúdo
Todo o conteúdo está centralizado no arquivo `src/App.jsx` e pode ser facilmente editado.

### Imagens
As imagens estão na pasta `src/assets/` e podem ser substituídas mantendo os mesmos nomes.

## 📞 Suporte

Para dúvidas ou suporte técnico:
- Email: contato@invstart.com
- WhatsApp: (11) 99999-9999

## 📄 Licença

Este projeto foi desenvolvido especificamente para o InvStart. Todos os direitos reservados.

---

**Desenvolvido com ❤️ para democratizar o acesso aos investimentos**

