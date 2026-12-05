# Órbita — refrigerante espacial

Site de uma marca fictícia de refrigerante, feito como estudo de interface. Cada sabor é um planeta e pinta a página inteira com a sua cor.

O que acontece na página:

- **Abertura:** contagem regressiva 3·2·1. A contagem segura no "1" até as fontes e os rótulos ficarem prontos, e então o foguete decola levando a tela junto.
- **Transição entre telas:** o foguete atravessa a tela em diagonal, e o rastro rosa, amarelo e azul cobre tudo enquanto o conteúdo troca por baixo.
- **Hero:** o Tito, astronauta mascote, flutua na frente de "SOBE A BOLHA".
- **Lata 3D (product flip):** a seção fica presa e a rolagem gira a lata, que troca de sabor quando o rótulo está de costas.
- **Diário de bordo (genie scroll):** os cards se espremem como uma janela minimizando quando você rola rápido.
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

Vite 8 sem framework (HTML, CSS e JS puros), GSAP 3.15 com ScrollTrigger e Lenis 1.3. As fontes, Unbounded e Instrument Sans, vêm do Fontsource. As versões estão travadas no `package.json`. A especificação fica em `SPEC.md` e os testes em `tests/`.

## Onde mexer

| o quê | onde |
|---|---|
| sabores (nome, planeta, cores, textos, medidores) | `src/dados/sabores.js` |
| cores e tempos de animação | `src/styles/tokens.css` |
| textos e desenhos de cada seção | `src/sections/*.html` (o plugin do `vite.config.js` troca cada `<!-- @secao nome -->`) |
| estilos de cada seção | `src/sections/*.css`, juntos em `src/styles/site.css` |
| movimento | `src/motion/*.js` (cada arquivo explica o que faz no cabeçalho) |
| contas testadas (lata, rotas, genie, formulário) | `src/motion/*-math.js` |
| rótulo da lata | `src/motion/rotulos.js` (desenhado em canvas com as fontes da página) |

Órbita, Tito, os sabores e os pontos de venda são inventados.
