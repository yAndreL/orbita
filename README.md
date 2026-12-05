# Órbita — refrigerante espacial

Site de uma marca fictícia de refrigerante, feito como estudo de interface. Cada sabor é um planeta e pinta a página inteira com a sua cor.

O que acontece na página:

- **Abertura:** o foguete sobe conforme a página carrega (fontes, rótulos e cena 3D) e, em 100%, decola levando a tela junto.
- **Transição entre telas:** o foguete atravessa a tela em diagonal, e o rastro rosa, amarelo e azul cobre tudo enquanto o conteúdo troca por baixo.
- **Hero:** a janela do planeta abre a partir de uma linha fina (clip-path reveal) e mostra a lata 3D; o Tito, astronauta mascote, acena do lado.
- **Lata 3D (three.js):** uma lata de verdade, feita por código, que passeia pela página: no hero, no centro da seção da lata (que fica presa enquanto a rolagem gira a lata e troca o sabor com o rótulo de costas), na coluna do Diário de bordo, e decola no Lançamento.
- **Telas:** Sabores (mapa dos planetas), Missão e Onde achar (formulário de demonstração).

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
| modelo 3D da lata | `src/motion/lata3d.js`; percurso pela página em `src/motion/lata.js` |
| rótulo da lata | `src/motion/rotulos.js` (desenhado em canvas com as fontes da página) |

Órbita, Tito, os sabores e os pontos de venda são inventados.
