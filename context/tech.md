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

## Personagens animados (rodada 14)
- Origem: seis ilustrações do André em `tools/elenco/originais/`. `tools/elenco/tracar.py` passa cada uma para SVG (uma peça por cor, 520 a 710 curvas, ~25 KB) e grava `src/motion/elenco/desenhos/*.json` e `public/img/tito.svg`. As peças, a ordem e o que cada uma tem por baixo das vizinhas estão em `tools/elenco/pecas.py`; `--mapa` mostra o número de cada região.
- `src/motion/elenco/boneco.js` é o motor: cada ponto das curvas segue um ou dois ossos (`boneco-math.js`), e por isso braço, perna e antena dobram sem emenda. Peça presa a um osso só gira inteira por `transform`; só a peça mole reescreve o `d`.
- `esqueletos.js` tem ossos, membros (`eixo`, `juntas`, `folga` = trecho em que dois ossos se misturam), pele (peça → osso ou membro) e o `quadro(t, dt, { olhar, ac, pisca })` de cada personagem. Coordenadas do desenho original (1254 × 1254); ângulos em graus; tudo em zero = desenho original.
- `frutas.js`: cenário desenhado por código (`massa`, `folha`, `meiaRodela`, `guarana`). `index.js`: quem entra em cada metade e em que posição. `src/motion/bichos.js`: relógio, olhar, piscadas e gesto.
- Se aparecer uma pontinha na raiz de um membro quando ele gira, a peça está mais larga por baixo do que o membro: em `pecas.py`, troque `sob` por `prolonga`. Se aparecer buraco, falta `poli` na peça de baixo. Confira sempre em vários instantes e com `ac` = 1.
- Um ponto segue o membro cujo eixo está mais perto. Se uma parte longe entortar junto (aconteceu com o focinho da Zuzu e a antena), dê a ela um eixo próprio.
- Cor trocada por sabor: `cores` no esqueleto (vestido da Zuzu, pernas da Lua, antena, mão e pingos do Pires).
- Posição em tela estreita: `--k` por personagem em `hero.css` (quanto ele sai pela borda, para o rosto cair ao lado da lata).

## Lacre da lata (rodada 11)
- `tools/recortar-tampa.py` corta o bocal no contorno liso e regrava `public/modelos/tampa.{json,bin}`. `lacre-math.js` tem os ângulos e o peso de cada vértice (lingueta parada, anel dobrando); `lata3d.js` aplica na malha só quando o ângulo muda.

## Troca de sabor
- Troca de sabor da lata copiada da MANA (lida no código deles): 0,3 s de antecipação + `elastic.out(0.34, 0.26)` 1,3 s, 540° por passo, escorregão lateral, trava de 1 s. `saborNaTroca` mantém a troca do rótulo só de costas.

## Hero clonado da MANA (rodada 9, skill reanimate)
- Evidência e especificação em `.reanimate/hero-mana/` (ignorada pelo git). Timeline do hero: 1 unidade = 1 tela (hero com 1160vh).
- Abertura: metades `.hero__metade--esq/--dir` (x ∓50%, y −80%, rot ∓20° em 3 telas); lata com `poseDescida` (1,12π, −π, −π, power1.out, o padrão que a timeline da MANA acaba usando).
- Troca de sabor: `.hero__arte` é a roda (centro 3 telas abaixo); uma cópia do painel entra a 45° e some no fim.
