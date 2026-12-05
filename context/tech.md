# Tech — Órbita

> **Read only when needed:** antes de escrever código. Fora dessas situações, não leia.

- Mesma stack do Le Château (pedido do André): Vite sem framework, GSAP + ScrollTrigger, Lenis, fontes pelo Fontsource. Versões travadas no `package.json`.
- Lata 3D em three.js (0.181), modelada por código em `src/motion/lata3d.js` (cilindro + tornos), carregada sob demanda. O André pediu para tentar o Tripo (tripo.ai) pelo MCP; não há conector do Tripo no diretório, e a lata não precisava de modelo gerado.
- Estrutura: `index.html` com `<!-- @secao nome -->`, trocado pelo plugin do `vite.config.js` por `src/sections/nome.html`; estilos de cada seção em `src/sections/nome.css`; movimento em `src/motion/*.js`; dados dos sabores em `src/dados/sabores.js`.
- Telas por hash (`#/`, `#/sabores`, `#/missao`, `#/onde`), todas no mesmo documento; a troca passa pela transição do foguete.
- Metodologia do André: SPEC antes dos testes, testes antes do código. `SPEC.md` na raiz, testes em `tests/` (Vitest) para as funções puras.
- Repositório: github.com/yAndreL/orbita (público), no ar em https://yandrel.github.io/orbita/.
- Publicação: workflow `.github/workflows/deploy.yml` publica o `dist/` no GitHub Pages a cada push na `main` (`base: './'`).

## Em aberto
