# Casal Tchê Barbearia — SPA (React + Vite + pnpm)

SPA com 4 páginas (Início, Sobre, Serviços, Contato). A imagem enviada pelo
cliente é usada como plano de fundo real, de duas formas diferentes:

- **Início (`/`)**: a imagem inteira, na proporção original, como pôster de
  fundo — com duas áreas invisíveis e clicáveis exatamente sobre o
  "Marque seu horário" e o número de WhatsApp que já estão desenhados nela.
- **Sobre, Serviços e Contato**: a mesma imagem, mas ampliada e reposicionada
  via CSS para mostrar só a textura de fundo (o gradiente preto/dourado com
  as linhas finas), sem repetir o logo/texto — como uma ambientação visual
  consistente por trás do conteúdo real de cada página.

## Estrutura

```
src/
  assets/images/casaltche-poster.jpg   -> a imagem original enviada
  data/business.js                     -> todo o conteúdo editável (textos, WhatsApp, serviços, horários)
  components/
    Navbar.jsx           -> menu de navegação (Início / Sobre / Serviços / Contato)
    PageBackground.jsx    -> aplica o fundo (variant="full" ou "texture")
    Footer.jsx             -> rodapé das páginas internas
    WhatsAppFloat.jsx       -> botão flutuante de WhatsApp
    GptMakerWidget.jsx       -> injeta o script do assistente GPTmaker quando existir
    icons.jsx                 -> ícones SVG usados nas páginas
  pages/
    Home.jsx             -> usa PageBackground variant="full"
    Sobre.jsx              -> usa PageBackground variant="texture"
    Servicos.jsx             -> usa PageBackground variant="texture"
    Contato.jsx                -> usa PageBackground variant="texture"
  App.jsx                -> define as rotas (react-router-dom)
  main.jsx                 -> monta o BrowserRouter
  index.css                  -> ÚNICO arquivo de estilos, dividido em seções
```

Todo texto (nome, WhatsApp, endereço, horários, serviços e preços) fica em
`src/data/business.js` — edite ali, sem precisar tocar nos componentes.

## Ajustando o recorte da textura de fundo

Em `src/index.css`, a classe `.page-bg--texture` controla qual pedaço da
imagem aparece nas páginas internas:

```css
.page-bg--texture {
  background-image: url("./assets/images/casaltche-poster.jpg");
  background-size: 400% auto;   /* zoom aplicado */
  background-position: top left; /* canto mostrado */
}
```

Se quiser mostrar outro canto (por exemplo, o canto inferior direito, que
também tem um desenho dourado bonito sem texto), troque `background-position`
para `bottom right`, ou ajuste o `background-size` para um zoom maior/menor.

## Assistente GPTmaker

Quando o bot estiver publicado, edite `src/data/business.js`:

```js
export const gptMakerEmbedUrl = "https://url-do-script-fornecida-pelo-gptmaker.js";
```

O `GptMakerWidget.jsx` injeta o script sozinho — nada mais precisa mudar.

## Passo a passo — rodar localmente (VSCode)

Pré-requisito: Node.js 18+ e pnpm instalados.

```bash
# instalar o pnpm, se ainda não tiver
npm install -g pnpm

# dentro da pasta do projeto
cd casaltche-barbearia
pnpm install
pnpm dev
```

Abra o endereço que aparecer no terminal (ex: `http://localhost:5173`).

## Passo a passo — publicar na Vercel

O arquivo `vercel.json` já está incluído, com a regra de rewrite necessária
para que rotas como `/sobre` funcionem corretamente ao dar refresh na página
(sem isso, uma SPA com react-router costuma dar erro 404 no F5).

### Opção A — CLI (mais rápido, gera link de preview na hora)

```bash
npm install -g vercel
cd casaltche-barbearia
vercel
```

Responda as perguntas do terminal (aceitar os padrões detectados como
projeto Vite está correto). Ao final, a CLI mostra o link de preview
(`algo.vercel.app`) — esse é o link para o cliente aprovar.

Para gerar a versão de produção depois de aprovado:

```bash
vercel --prod
```

### Opção B — GitHub + Vercel (melhor para manter atualizações)

```bash
cd casaltche-barbearia
git init
git add .
git commit -m "SPA Casal Tchê Barbearia"
git remote add origin https://github.com/SEU_USUARIO/casaltche-barbearia.git
git branch -M main
git push -u origin main
```

Depois, em [vercel.com](https://vercel.com): **Add New Project** → selecione o
repositório → a Vercel detecta Vite automaticamente (Build Command:
`vite build`, Output Directory: `dist`) → **Deploy**.
