# Órbita — refrigerante espacial

Site de uma marca fictícia de refrigerante, feito como estudo de interface. Cada sabor é um planeta e pinta a página inteira com a sua cor.

O que acontece na página (a tela Início segue a estrutura e o ritmo do site da MANA yerba mate, com arte e tema próprios):

- **Abertura:** "COM GÁS DE OUTRO PLANETA" é escrita letra por letra conforme a página carrega (fontes, rótulos e cena 3D); cada letra entra colorida e escurece.
- **Hero preso:** a lata 3D (three.js) no centro segue o mouse; nas bordas, os personagens de cada sabor (Faísca, o foguete, e Tito, o astronauta; Pires, o disco voador; Lua e Bambo, o planeta de bambolê; Zuzu, a alienígena) e as frutas, em SVG com esqueleto, se mexem e olham para o mouse. ← → trocam o sabor em laço (a lata gira, a cor muda, o elenco troca).
- **Rolando o hero:** as ilustrações saem voando, o fundo sobe com a borda curva, aparece "Órbita? Refri? De que planeta você veio?", a lata abre e solta bolhas, os cartões do Diário de bordo atravessam a tela, a frase em arco passa e a lata afunda.
- **Depois:** duas janelas ilustradas, "SABORES" gigante, o carrossel "Sabores da casa", a chamada com o foguete, a faixa amarela com fotos e o rodapé.
- **Transição entre telas:** o foguete atravessa a tela e o rastro cobre tudo enquanto o conteúdo troca. Telas: Sabores, Missão e Onde achar (formulário de demonstração).

## Rodar

```bash
npm install
npm run dev       # http://localhost:5194/
npm test          # testes das contas puras (Vitest)
npm run build     # gera dist/
npm run preview   # serve o dist/ em http://localhost:5194/
```

- `?pronto` abre sem a abertura.
- `#/sabores`, `#/missao` e `#/onde` abrem direto numa tela.

Cada push na `main` publica no GitHub Pages pelo workflow `.github/workflows/deploy.yml`. O `base: './'` faz funcionar em subpasta.

## Stack

Vite 8 sem framework (HTML, CSS e JS puros), GSAP 3.15 com ScrollTrigger, Lenis 1.3 e three.js 0.181 (só a lata, carregada sob demanda). As fontes, Unbounded e Instrument Sans, vêm do Fontsource. As versões estão travadas no `package.json`. A especificação fica em `SPEC.md` e os testes em `tests/`.

## Onde mexer

| o quê | onde |
|---|---|
| sabores (nome, planeta, cores, textos, medidores) | `src/dados/sabores.js` |
| cores e tempos de animação | `src/styles/tokens.css` |
| textos e desenhos de cada seção | `src/sections/*.html` (o plugin do `vite.config.js` troca cada `<!-- @secao nome -->`) |
| estilos de cada seção | `src/sections/*.css`, juntos em `src/styles/site.css` |
| movimento | `src/motion/*.js` (cada arquivo explica o que faz no cabeçalho) |
| contas testadas (lata, rotas, abertura, formulário) | `src/motion/*-math.js` |
| personagens (SVG com esqueleto) | desenhos em `src/motion/elenco/desenhos/`, gerados de `tools/elenco/originais/` por `tools/elenco/tracar.py`; ossos e movimento em `src/motion/elenco/esqueletos.js` |
| modelo 3D da lata | `src/motion/lata3d.js`; carrossel, mouse e posição em `src/motion/lata.js`; a história do hero em `src/motion/hero.js` |
| fotos (janelas e polaroides) | `public/img/fotos/` + `fotos.json` (ver o LEIA-ME de lá) |
| rótulo da lata | `src/motion/rotulos.js` (desenhado em canvas com as fontes da página) |

Órbita, Tito, os sabores e os pontos de venda são inventados.

## Créditos

- Ícones dos cartões: [Phosphor Icons](https://phosphoricons.com), licença MIT.
- Fotos de exemplo geradas com IA para o estudo.
- Tampa e aba da lata 3D: geometria adaptada (só a forma, sem texturas nem marcas) de ["Soda Cans - Classic 355ml"](https://sketchfab.com/3d-models/soda-cans-classic-355ml-free-download-3d2567b6ac384ebaa2223847c21563b1), de [Mark Peters](https://sketchfab.com/mark-peters), licença [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Uso não comercial; recortada, reescalada e com furo, plaqueta e animação de abertura próprios.
