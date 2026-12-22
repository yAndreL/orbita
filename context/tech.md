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

## Personagens animados (rodada 13)
- `src/motion/bichos.js` é o motor (relógio, olhar, piscadas, gesto); os desenhos ficam em `src/motion/elenco/`, um arquivo por sabor. Cada personagem é uma função que desenha num SVG de 720 × 900 e devolve `quadro(t, dt, { olhar, ac, pisca })`.
- `traco.js` tem as ferramentas: `membro` (dois ossos + junta em arco), `curva` (espinha do tronco), `tubo` e `peca` (massa em volta da espinha, com `linhas` soltas opcionais), `calca` (duas pernas numa forma só), `risco` (a linha fina), `recorte` + `rabisco` (estampa), `mao`, `punho`, `sapato`, `olho`, `sorriso`, `reflexo`, `Mola`. Em `arte()`, `§l` é a linha de tinta e `§b` a branca.
- `mao(..., { lado })`: com a palma para a gente, mão esquerda do personagem = 1, direita = -1. Costas da mão: inverta.
- Regras: desenhe de trás para a frente; a ponta do membro termina na origem do sapato ou da mão, que vêm por cima; duas massas da mesma cor pedem uma linha entre elas; braço aberto dobra o cotovelo para baixo (`lado` 1 à direita, -1 à esquerda); a barra da calça cai por cima do sapato. Antes de entregar, veja mãos, pés e contatos ampliados em vários instantes e com `ac` = 1.
- Posição por tamanho de tela: `--k` por personagem em `hero.css` (quanto ele sai pela borda).
- Personagem novo: escreva a função, registre em `elenco/index.js` e ponha `<svg class="elenco" data-bicho="nome">` no painel do sabor em `hero.html`. `tests/elenco.test.js` roda 40 s de cada um procurando números inválidos.
- `public/img/tito.webp` (tela Missão) é um print do Tito com fundo transparente; mudou o desenho, gere de novo.

## Lacre da lata (rodada 11)
- `tools/recortar-tampa.py` corta o bocal no contorno liso e regrava `public/modelos/tampa.{json,bin}`. `lacre-math.js` tem os ângulos e o peso de cada vértice (lingueta parada, anel dobrando); `lata3d.js` aplica na malha só quando o ângulo muda.

## Troca de sabor
- Troca de sabor da lata copiada da MANA (lida no código deles): 0,3 s de antecipação + `elastic.out(0.34, 0.26)` 1,3 s, 540° por passo, escorregão lateral, trava de 1 s. `saborNaTroca` mantém a troca do rótulo só de costas.

## Hero clonado da MANA (rodada 9, skill reanimate)
- Evidência e especificação em `.reanimate/hero-mana/` (ignorada pelo git). Timeline do hero: 1 unidade = 1 tela (hero com 1160vh).
- Abertura: metades `.hero__metade--esq/--dir` (x ∓50%, y −80%, rot ∓20° em 3 telas); lata com `poseDescida` (1,12π, −π, −π, power1.out, o padrão que a timeline da MANA acaba usando).
- Troca de sabor: `.hero__arte` é a roda (centro 3 telas abaixo); uma cópia do painel entra a 45° e some no fim.
