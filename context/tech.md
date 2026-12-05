# Tech — Órbita

> **Read only when needed:** antes de escrever código. Fora dessas situações, não leia.

- Mesma stack do Le Château (pedido do André): Vite sem framework, GSAP + ScrollTrigger, Lenis, fontes pelo Fontsource. Versões travadas no `package.json`.
- Estrutura: `index.html` com `<!-- @secao nome -->`, trocado pelo plugin do `vite.config.js` por `src/sections/nome.html`; estilos de cada seção em `src/sections/nome.css`; movimento em `src/motion/*.js`; dados dos sabores em `src/dados/sabores.js`.
- Telas por hash (`#/`, `#/sabores`, `#/missao`, `#/onde`), todas no mesmo documento; a troca passa pela transição do foguete.
- Metodologia do André: SPEC antes dos testes, testes antes do código. `SPEC.md` na raiz, testes em `tests/` (Vitest) para as funções puras.
- Publicação: workflow `.github/workflows/deploy.yml` publica o `dist/` no GitHub Pages a cada push na `main` (`base: './'`).

## Em aberto
- Repositório no GitHub (nome e se é público).
