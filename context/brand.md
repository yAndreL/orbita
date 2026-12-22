# Marca — Órbita

> **Read only when needed:** antes de qualquer UI ou peça visual. Fora dessas situações, não leia.

- Marca fictícia de refrigerante, inventada para este estudo (o André pediu "uma marca de refrigerantes aleatória").
- Nome: Órbita. Mascote: Tito, o astronauta (desde a rodada 14, o do desenho do André: flutua, acena e mostra a língua; não segura mais a lata).
- Cada sabor é um planeta e tem o próprio "chão" de cor; a página inteira muda de cor junto com o sabor.

## Sabores e cores
| Sabor | Planeta | Chão | Tinta do sabor | Claro |
|---|---|---|---|---|
| Limão | Limercúrio | #B5DC5A | #2E5E1E | #E4F5B5 |
| Laranja | Laranjúpiter | #FFA43A | #8A3A0C | #FFE0B0 |
| Uva | Uvano | #A98BF0 | #3E2385 | #E3D8FF |
| Guaraná | Guaranarte | #FF6B57 | #7A1712 | #FFD3C9 |

Cores fixas: tinta espacial #1E2459 (texto e formas escuras), creme lunar #FFF4DE (painéis), estrela #FFD447, rastro rosa #FF5FA2.

## Tipografia
- Unbounded (variável, 800–900) só nos títulos gigantes e na marca, em caixa alta.
- Instrument Sans (variável) no texto e nos botões, em caixa normal.

## Referências visuais
- Referência principal enviada pelo André: site da MANA yerba mate (ilustração vetorial chapada, cada sabor com seu mundo de cor, foguete com rastro rosa e amarelo, botões em pílula, humor).
- Direção escolhida: "B — Órbita, refri espacial". Mistura: foguete e humor da MANA, mascote desenhado (PostHog), títulos gigantes em caixa alta (Nike, trocando a fonte proprietária pela Unbounded).
- Decisão ousada: o chão da página é a cor do sabor atual, e muda inteiro.
- Efeitos pedidos: abertura em que o foguete sobe conforme a página carrega (a contagem 3·2·1 foi reprovada); transição entre telas em que o foguete atravessa a tela e o rastro cobre tudo (aprovada: "ficou muito boa").
- Efeitos do catálogo: 3D product flip (ref. MAWA) com uma lata 3D de verdade que passeia pela página, e Clip-path reveal (a janela da lata abre a partir de uma linha no início). O Genie scroll foi testado e reprovado; saiu.
- Rodada 2 de ajustes pedida pelo André: o Tito e o anel do planeta ficaram esquisitos (redesenhados: contorno em tudo, anel com a metade da frente recortada); a tampa e o fundo da lata precisavam girar junto (virou modelo 3D); nenhuma tela pode mostrar a próxima seção sem rolar.
- Evitar: gradiente roxo-azul de "IA", cards com emoji, hero centralizado com dois botões e mockup, sombra suave em tudo.

## Rodada 3 (pedido do André): estrutura da MANA, tema nosso
- O André mostrou que o resultado estava "bem diferente" do exemplo. Estudo do site da MANA no ar (antes só havia a página salva, que não roda o JS): abertura com a frase escrita letra por letra em cores; hero longo e preso com a lata 3D (three.js) no centro, ilustrações animadas nas bordas, carrossel de sabor (← → e pílula); ao rolar, as ilustrações saem, o fundo sobe com borda curva, aparece a pergunta, a lata abre e solta bolhas, cartões atravessam a tela, frase em arco; depois duas fotos, palavra gigante, carrossel de produtos, chamada com foguete e rodapé com joguinho.
- Pedido: manter o nosso tema (espaço), mas com a estrutura parecida com a da MANA, e personagens e elementos animados (piscar, acenar, balançar) e a lata respondendo ao mouse. A abertura deve seguir a ideia da MANA (letras), não o foguete.
- Feito com arte própria: Zuzu (alienígena que pisca, acena e mexe a antena), flores-estrela, fruta do sabor numa estrela que explode, planeta com anel, escotilha e o Tito. Títulos em Unbounded 300 (fino), no espírito da MANA.
- Fora: a faixa de fotos do Instagram (eram fotos reais); as duas fotos viraram dois painéis ilustrados.

## Rodada 4 (pedido do André)
- Reprovados: o topo da lata e os desenhos (Zuzu, Tito). Refeitos: lata fina de 350 ml com recravação, painel rebaixado, abertura, aba com furo e rebite, e faixa de texto no ombro; desenhos sem contorno grosso, com degradês e padrões em linha fina, no espírito das ilustrações da MANA.
- A lata gira no próprio eixo ao descer e com os cartões, fica mais baixa nos cartões e segue o mouse; os cartões passam um de cada vez.
- Produtos: só o nome e a foto da lata (renderizada do modelo 3D); no hover, a ilustração chapada aparece por três círculos e surgem os botões (como na MANA).
- Títulos com digitação colorida ao aparecer; dobra curva que se estica com a rolagem (creme → amarelo); faixa amarela com polaroides.
- Fotos das janelas e das polaroides: o André vai gerar com IA a partir dos prompts que mandei; os arquivos entram em `public/img/fotos/` (ver LEIA-ME de lá).

## Rodada 5 (pedido do André)
- Fotos geradas por ele entraram nas janelas e nas polaroides.
- Frases em arco precisam aparecer inteiras; o foguete não pode cobrir o texto.
- Saiu o joguinho do rodapé: rodapé simples (marca grande, links, contato de exemplo, nota).
- Cartões com ícones de verdade (Phosphor, cheios). Lata: na descida tomba de lado, nos cartões fica pequena e quase em pé girando uma volta só, como na MANA; tampa refeita com base em fotos de tampas reais (friso em gota, linha de corte, aba com furo e fenda, rebite).

- Rodada 6: a lata 3D entrou nos cards da tela Sabores (gira devagar e inclina com o mouse); o Tito da Missão aparecia sem capacete (degradês presos ao Tito escondido do Início) e foi consertado.

## Em aberto
- Logo definitivo (hoje é só o nome em Unbounded com o "O" em anel).

## Rodada 10: elenco por sabor (pedido do André: "na MANA, a cada sabor mudam os personagens")
- Referências: ilustrações da MANA (Camille Charbonneau: formas chapadas, cores vivas, aventura otimista); Lottie da MANA (24 fps, voltas de 4 a 6,3 s, giros de 5° a 12°, partes presas umas às outras); princípios de sobreposição e ação secundária.
- Limão: Zuzu e Tito. Laranja (Laranjúpiter): Sol (raios girando, óculos na testa) e Jupi (Júpiter de faixas, mancha vermelha, duas luas em órbita). Uva (Uvano): Cacho (bagos com balanço atrasado, gavinha em mola) e Lua (touca com pompom, estrelinha na mão). Guaraná (Guaranarte): Rover (rodas, câmera, antena, garra) e Olhudo (o guaraná aberto parece um olho; a casca é a pálpebra).
- Gerador: `tools/elenco.py` fora do repositório; os desenhos ficam em `src/sections/hero.html` com marcas b-* que o motor de `bichos.js` anima.

## Rodada 11: personagens reconstruídos e lacre (pedido do André)
- Pedido: reconstruir os personagens inspirados nos da MANA. O elenco da rodada 10 (bolinhas com rosto e braços de palito, paradas) saiu; ficaram os nomes e a ideia de um par por sabor.
- O que foi trazido da MANA, olhando o site no ar: figuras em ação e fora de escala, cortadas pela borda; roupa e estampa; cor chapada com poucas cores fortes por cena; linha fina escura só nos detalhes. Nenhum personagem, pose ou desenho deles foi copiado.
- Paleta comum: tinta #1E2459, creme #FFF4DE, rosa #FF5FA2, estrela #FFD447, azul #3E63E8, mais a cor do sabor.
- Reprovado antes: mãos com dedos (seguem redondas).
- Lata: o lacre atravessava a tampa ao abrir e o bocal era serrilhado; os dois foram refeitos.

## Rodada 12: personagens refeitos com contorno (reprovação do André)
- **Reprovado:** o elenco da rodada 11, sem contorno. "O Tito tá com 4 pernas", "o alien tá com o tornozelo fora do tênis", "camadas que parecem estar erradas". A lata foi aprovada: não mexer.
- O que mudou: contorno único de tinta (6 unidades em 720 × 900), uma cor por peça, poses mais simples de ler, objetos separados do corpo. Tito agora usa a boia na cintura; a Lua é o corpo inteiro; o Olhudo é a própria fruta.
- Método: regras de desenho das skills de ilustração em SVG do MengTo (github.com/MengTo/Skills, `agent-skills/illustration`, MIT): construção de membro, contato, ordem das camadas e revisão com zoom em mãos, pés e contatos. Nenhum desenho de lá foi usado.

## Rodada 13: elenco no traço da MANA (pedido do André)
- A rodada 12 (contorno grosso em tudo) melhorou, mas o pedido foi seguir os traços artísticos da MANA. Correções pontuais dele: a mão do Tito fica atrás do refri e o polegar estava do lado errado.
- O que define o traço, visto no site no ar: ver "Traço" na SPEC, seção 5. Cada sabor usa 4 ou 5 cores fortes.
- Paletas: limão (coral, amarelo, marinho, rosa, branco, verdes); laranja (branco, coral, amarelo, azul-céu, marinho, rosa); uva (amarelo, pink, uva, azul-céu, branco); guaraná (carmim, marinho, amarelo, azul-céu, branco).
- Mãos: agora têm dedinhos curtos, como as da MANA. Substitui a regra antiga de mão sem dedos.
- Nada de personagem, pose ou cena da MANA: só a linguagem do traço.

## Rodada 14: elenco do André (dezembro de 2026)
- O André mandou seis ilustrações prontas (astronauta, alienígena, planeta com anel, foguete, disco voador e lua) para entrar **no lugar** do elenco anterior, em SVG. Substitui os personagens das rodadas 10 a 13.
- Traço: massas chapadas sem contorno, membros de mangueira, mãos e tênis grandes, ondas, pintinhas e tracinhos por cima da cor, olho de "fatia de torta", creme no lugar do branco.
- Nomes: Tito e Zuzu continuam; os outros são sugestão, sem confirmação do André: Faísca (foguete), Pires (disco voador), Bambo (planeta), Lua.
- São seis para oito metades de tela: Laranja e Guaraná têm um personagem e, do outro lado, a fruta como cenário, no mesmo traço e sem rosto.
