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

## Personagens animados (rodada 8)
- Zuzu e Tito usam "esqueletos" em `src/motion/bichos.js`: a cada quadro do ticker do GSAP o código recalcula atributos do SVG (braço com curva, mão/luva na ponta, antenas e pernas em mola, squash e stretch, piscadas, pupilas no mouse). A geometria pura fica em `bichos-math.js` (testada). Decidido no lugar de Lottie (a MANA usa Lottie do After Effects): mesma fluidez, sem biblioteca nova.
- Troca de sabor da lata copiada da MANA (lida no código deles): 0,3 s de antecipação + `elastic.out(0.34, 0.26)` 1,3 s, 540° por passo, escorregão lateral, trava de 1 s. `saborNaTroca` mantém a troca do rótulo só de costas.

## Hero clonado da MANA (rodada 9, skill reanimate)
- Evidência e especificação em `.reanimate/hero-mana/` (ignorada pelo git). Timeline do hero: 1 unidade = 1 tela (hero com 1160vh).
- Abertura: metades `.hero__metade--esq/--dir` (x ∓50%, y −80%, rot ∓20° em 3 telas); lata com `poseDescida` (1,12π, −π, −π, power1.out, o padrão que a timeline da MANA acaba usando).
- Troca de sabor: `.hero__arte` é a roda (centro 3 telas abaixo); uma cópia do painel entra a 45° e some no fim.
