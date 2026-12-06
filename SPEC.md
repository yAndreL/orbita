# SPEC — Órbita

Comportamento esperado do site. Mudou algo aqui: atualize os testes em `tests/` e só depois o código.
A tela Início segue a estrutura e o ritmo do site da MANA yerba mate (referência do André), com arte, textos e tema próprios (espaço).

## 1. Abertura (loading)
- Fundo creme cobrindo a tela. A frase "COM GÁS DE OUTRO PLANETA" vai sendo escrita letra por letra, grande, em caixa alta fina.
- O número de letras visíveis acompanha o carregamento: progresso (0 a 100%) = soma dos pesos das tarefas concluídas, fontes (30), rótulos da lata (30) e cena 3D (40). Letras visíveis = arredondamento para cima de `progresso / 100 × total de letras` (espaços contam como letra). Nunca diminui.
- Cada letra nova entra colorida (as cores giram entre as dos sabores e o rosa) e escurece para a cor da tinta logo depois.
- Com a frase completa (e pelo menos ~1,6 s de abertura), a abertura sobe e sai pelo topo, com a borda de baixo curva.
- A rolagem fica travada durante a abertura. `?pronto` pula a abertura. Com `prefers-reduced-motion`, a frase aparece inteira e some com um fade curto.

## 2. Telas e rotas
- As telas são: `inicio`, `sabores`, `missao`, `onde`.
- Na tela `missao`, o Tito aparece como ilustração em imagem parada (public/img/tito.webp, fundo transparente, com contorno).
- A rota vem do hash: `""`, `"#"`, `"#/"` → `inicio`; `"#/sabores"` → `sabores`; barras extras e maiúsculas são aceitas (`"#/Sabores/"` → `sabores`). Hash desconhecido → `inicio`.
- Trocar de tela passa pela transição do foguete (seção 3). Pedir a tela atual não faz nada.
- Ao trocar, a nova tela abre no topo, o título da aba muda e o foco vai para o título da tela (acessibilidade).
- Toda tela ocupa pelo menos a altura da janela: o rodapé (ou a próxima seção) só aparece quando a pessoa rola.
- Cliques durante uma transição são ignorados até ela terminar; a última tela pedida vence.

## 3. Transição entre telas
- Um foguete atravessa a tela em diagonal (de baixo à esquerda para cima à direita) e deixa um rastro de três faixas (rosa, amarelo e tinta espacial) que cobre a tela inteira.
- Com a tela coberta, o conteúdo é trocado; depois as faixas saem pelo outro lado, a de tinta primeiro.
- Cobrir e descobrir levam ~0,5 s cada. Com `prefers-reduced-motion`, vira um fade de 0,2 s.

## 4. Início — hero (preso, longo)
- Saída da abertura (como a MANA): depois das palavras, a mesma transição da troca de página (o foguete atravessa por cima das palavras e o rastro cobre a tela); com ela coberta a abertura sai e os personagens começam a entrar; quando as faixas se desfazem, o início já está na cor do sabor (nada de tela creme seguida do fundo colorido descendo).
- Entrada depois do carregamento (como a MANA): a lata gira até a pose partindo de (x .3 volta, y 1 volta, z .2 volta) em 1,1 s (power2.out, +0,3 s) e sobe de baixo com mola; as metades chegam de fora da tela (−100% / +100%, giradas ∓40°, presas nos cantos de baixo) até o lugar, com mola (elastic.out(.8, .75), 1,2 s, +0,8 s e +0,9 s); os botões entram em seguida.
- O hero fica preso enquanto a rolagem conta uma pequena história (cerca de 5 telas de rolagem):
  1. **Parado (como a MANA):** fundo da cor do sabor, lata 3D grande, em pé e reta no centro (~75% da altura), e as ilustrações em duas metades da tela: à esquerda o Zuzu (~40% da largura da tela, cortado pela borda), o planeta e as flores; à direita o Tito, a escotilha, a flor e a fruta. Embaixo, os botões ← → com a pílula do nome do sabor.
  2. **A lata segue o mouse:** inclina na direção do ponteiro (até ~12°) e volta ao centro quando o ponteiro sai. Em telas de toque, não há esse efeito.
  3. **Rolando (3 telas de rolagem, números do código da MANA):** a metade esquerda vai para x −50%, y −80% e gira −20° (presa no canto de baixo à esquerda); a direita vai para x +50%, y −80% e gira +20° (canto de baixo à direita), em ritmo constante. Ao mesmo tempo a lata gira 1,12 volta para a frente no eixo horizontal, meia volta no eixo vertical e meia volta no eixo da tela (power1.out, o padrão do GSAP que a timeline deles acaba usando: o giro acontece mais no começo), o que a faz terminar inclinada 21,6° para o leitor com o rótulo de frente; ela desce até a base e fica ~1,3× maior. Os botões de sabor somem passando 1 tela. O fundo colorido só sai, subindo com a borda curva, no fim da 3ª tela, e a pergunta entra embaixo dele.
  4. **A pergunta:** "ÓRBITA? REFRI? DE QUE PLANETA VOCÊ VEIO?" e "(a gente explica)" aparecem no meio; logo depois o lacre da lata abre com mola (elastic.out(1, .75), como a MANA) e um punhado de bolhas sai de dentro do bocal aberto (só na hora de abrir, por ~1,5 s; não antes e não sem parar).
  5. **Os cards:** a pergunta sai inclinando e os cards inclinados (os itens do Diário de bordo, cada um com pílula de título, texto e ícone) atravessam a tela da direita para a esquerda **um de cada vez** (o espaço entre eles é de uma tela). A lata fica menor e mais baixa (só a parte de cima aparece), quase em pé, e gira devagar no próprio eixo: uma volta inteira ao longo de todos os cards, então só a faixa do ombro e o rótulo correm de lado. O mouse só inclina a lata um pouco (não muda o giro).
  - Cada card tem um ícone de verdade (pictograma cheio, de uma cor, da biblioteca Phosphor, licença MIT): faísca (gás), fatia de laranja (fruta), reciclagem (lata), floco de neve (gelada), gota cortada (sem corante), selo de aprovado (Tito).
  6. **A frase em arco:** "GÁS QUE SOBE ATÉ A LUA" passa em curva enquanto a lata afunda e sai pela base.
- **Carrossel de sabores:** ← e → trocam o sabor em laço (depois do guaraná vem o limão). A lata gira meia volta até o próximo sabor (o rótulo troca de costas), o chão muda de cor e a fruta da ilustração troca. Setas do teclado ← → fazem o mesmo quando o hero está na tela.
- Na troca de sabor (no topo do hero), o painel de personagens gira numa roda com centro 3 telas abaixo: o painel atual sai para um lado e o do novo sabor entra pelo outro (antecipa 15° em 0,4 s com power2.in e completa os 45° com elastic.out(0.34, 0.26) em 1,2 s). Os personagens não piscam nem pulam de pose no fim do giro.
- O sabor `n` do carrossel é `n mod 4` (limão, laranja, uva, guaraná), e a lata fica de frente para ele no ângulo `n × 540°` (uma volta e meia por passo).
- Troca de sabor (como a MANA): antecipação de 0,3 s (30% do giro, acelerando), depois o resto do giro com mola (`elastic.out(0.34, 0.26)`, 1,3 s), que passa do ponto e balança algumas vezes até parar. Ao mesmo tempo a lata escorrega ~3% da tela para o lado do giro e volta (0,5 s ida, 0,5 s volta). Mesmo com a mola passando do ponto, cada faixa do rótulo só troca de sabor de costas.
- Fora da troca de sabor, o rótulo inteiro (frente e verso) é do sabor atual, então a lata pode girar à vontade sem mostrar outro sabor. Só durante a troca as faixas de costas já mostram o próximo.
- A faixa do ombro troca de sabor do mesmo jeito que o corpo: faixa por faixa, só de costas, junto com o rótulo (nunca no instante do clique).
- O verso do rótulo (planeta, texto e código de barras) é um painel só, centralizado nas costas da lata, e todo o texto cabe dentro dele.
- **A lata parece uma lata:** corpo e rótulo próprios; ombro, borda, tampa e aba com a geometria de uma lata clássica de 355 ml (modelo "Soda Cans - Classic 355ml" de Mark Peters, CC BY-NC 4.0, creditado no rodapé e no README), só a forma, com o nosso alumínio. A abertura fica do lado do leitor. Aberta, a argola sobe atrás em volta do rebite, o nariz empurra a plaqueta (o pedaço recortado na linha de corte do modelo) para dentro, e o bocal vira um buraco com paredes que afundam na lata (escuro no fundo). No ombro, uma faixa na cor escura do sabor com texto correndo em volta.
- Na posição do card `i` (0 a 5), com o progresso `p` (0 a 1) da etapa dos cards, o card fica em `x = (i × 1 − p × (total − 1 + 1,6) + 0,8)` larguras de tela a partir da esquerda: começa fora à direita, cada um passa pelo centro numa fração de `1 / (total − 1 + 1,6)` da etapa, e o último sai pela esquerda no fim.
- Com `prefers-reduced-motion`, as ilustrações ficam paradas, a lata não segue o mouse nem balança, e as etapas só se movem junto com a rolagem da pessoa (nada anda sozinho).
- Sem WebGL, aparece a lata em 2D (o rótulo do sabor atual).

## 5. Ilustrações do hero
- **Cada sabor tem o próprio elenco** (um painel por sabor na roda do hero, como a MANA):
  - Limão (Limercúrio): Zuzu e Tito.
  - Laranja (Laranjúpiter): **Sol**, bolinha solar com raios que giram devagar e óculos escuros na testa; **Jupi**, Júpiter de faixas com a mancha vermelha de bochecha e duas luas em órbita (passam por trás e pela frente).
  - Uva (Uvano): **Cacho**, um corpo só com silhueta de cacho (borda em arcos de bagos), olhos grandes, folha de chapéu e gavinha em mola; **Lua**, lua sonolenta de touca com pompom em mola, segurando uma estrelinha, com pernas e pantufas escuras bem visíveis.
  - Guaraná (Guaranarte): **Rover**, robô de Marte (rodas giram, câmera olha em volta, antena em mola, garra que acena); **Olhudo**, o guaraná aberto que parece um olho (a casca vermelha é a pálpebra).
- As mãos de todos os personagens são redondinhas, sem dedos (a garra do Rover é a exceção).
- Ritmo de todos (números dos Lottie da MANA): voltas de 4 a 6,3 s, giros de 5° a 12°, partes presas umas às outras e cada parte atrasada em relação à que a carrega (sobreposição). Só o painel visível anima.
- Desenhos próprios, chapados, com degradê nas flores, animados em laço suave enquanto o hero está na tela:
  - **Zuzu, o alienígena** (borda esquerda), animado como em programa de animação (o desenho deforma, não só gira):
    - o corpo sobe e desce amassando embaixo e esticando em cima, e inclina como gelatina;
    - acena de tempos em tempos: o braço curva, a mão balança com atraso em relação ao braço e a boca abre;
    - as antenas são molas: atrasam e balançam quando o corpo se mexe;
    - os três olhos piscam um pouco fora de sincronia e as pupilas seguem o mouse (no toque, olham em volta sozinhas).
  - **Flores-estrela** (duas ou três): balançam no caule.
  - **Fruta do sabor** sobre uma estrela que explode: limão, laranja, uva ou guaraná; balança e troca junto com o sabor.
  - **Planeta com anel** na frente de um sol: boia.
  - **Escotilha** oval com o espaço e estrelas passando.
  - **Tito**, o astronauta: flutua girando de leve; acena com o braço dobrando no cotovelo; as pernas pendem para baixo, com o joelho levemente dobrado, e as botas apontam para fora; elas balançam pouco, atrasadas em relação ao corpo; pisca; a estrela da antena cintila e um brilho passa no visor.
- Cada movimento para quando o hero sai da tela. O Zuzu e o Tito deformam o desenho (atributos do SVG, calculados a cada quadro); o resto usa só transform e opacity.

## 6. Início — depois do hero
- **Duas janelas:** duas fotos lado a lado (a lata no dia a dia). Enquanto as fotos não estão em `public/img/fotos/` (e listadas em `fotos.json`), aparece a lata 3D renderizada sobre a cor do sabor.
- **SABORES:** a palavra gigante com as letras nas cores dos sabores e um parágrafo curto.
- **Carrossel de produtos:** "Sabores da casa", setas ← → e o botão "Ver todos os sabores" (vai para `#/sabores`). Cada painel mostra só o nome e a foto da lata (renderizada a partir do modelo 3D) na cor do sabor. Ao passar o mouse (ou focar), uma segunda imagem de fundo, chapada e ilustrada, aparece por três círculos que crescem; a lata continua no centro e surgem os botões "Conhecer o sabor" e "Onde achar".
- **Faixa amarela "Na sua órbita":** fotos inclinadas, como polaroides, que se mexem um pouco com a rolagem; fotos em `public/img/fotos/`, com a lata renderizada no lugar enquanto não existem.
- **Chamada:** "VOCÊ BEBERIA TODO DIA?" em arco, inteira na tela (nenhuma letra cortada nem coberta), o foguete com rastro abaixo dela (o motor do foguete fica na ponta do rastro, apontado na mesma direção dele; o rastro continua para baixo por cima do creme da curva e some debaixo do amarelo da faixa seguinte, que passa por cima dele) e o botão "Pedir Órbita na minha cidade" (vai para `#/onde`).
- **Rodapé:** a marca grande, os links das telas, o contato de exemplo e a nota de marca fictícia (sem joguinho).
- As frases em arco (a do hero e a da chamada) aparecem inteiras: o caminho é mais longo que o texto.

## 6b. Tela Sabores
- Cada card de sabor mostra a lata 3D (o mesmo modelo do Início), com o rótulo e a faixa daquele sabor, girando devagar no próprio eixo. Com o mouse em cima do card, a lata inclina na direção do ponteiro e gira um pouco mais rápido.
- As latas só são desenhadas enquanto a tela Sabores está aberta e o card está visível.
- Sem WebGL, aparece o rótulo plano no lugar. Com `prefers-reduced-motion`, a lata fica parada de frente.
- Fora da troca de sabor, o rótulo da lata é a própria textura do sabor deslocada (`deslocamento = 0,5 − sabor × 0,5`, em voltas), igual ao que as faixas montariam para aquele sabor.

## 7. Movimentos que se repetem pela página
- **Digitação colorida:** alguns títulos (a pergunta do hero, "SABORES", "Sabores da casa", os títulos das telas e a frase em arco da chamada) aparecem letra por letra quando entram na tela, uma vez só, com cada letra entrando colorida e escurecendo, como na abertura.
- **Dobra entre seções:** onde uma seção creme encontra uma colorida, a borda de baixo da creme é uma curva que se estica para baixo conforme a rolagem (de reta a curva funda), por cima da seção seguinte.
- Com `prefers-reduced-motion`, os títulos aparecem prontos e as dobras ficam paradas na curva final.

## 8. Onde achar
- O formulário pede cidade e e-mail. Sem cidade ou com e-mail inválido, mostra o erro junto do campo e não confirma.
- Válido: mostra a confirmação na própria tela, dizendo que nesta demonstração nada é enviado.

## 9. Celular (telas até 760 px de largura)
- Nenhum elemento empurra a página para os lados (sem rolagem horizontal).
- A lata do hero cabe na largura com folga: altura até 48% da tela e nunca mais que 1,1× a largura. Não encosta no Zuzu nem no Tito.
- As ilustrações do hero não ficam atrás do menu; a escotilha some no celular.
- Os cards da descida só entram na tela quando chega a vez deles (nenhum aparece na borda no hero parado).
- Na etapa dos cards, a lata continua visível embaixo deles: a tampa e o topo do rótulo aparecem entre 60% e 100% da altura da tela.
- A frase em arco "Gás que sobe até a Lua" passa com letra grande (~70 px). "Você beberia todo dia?" vira dois arcos, com letra de pelo menos 34 px.
- A lata não muda de tamanho quando a barra do navegador aparece ou some ao rolar; só ao girar o celular.
- As fotos de lata renderizadas (Sabores da casa, janelas) mostram a lata inteira em qualquer densidade de tela.

- As seções com dobra curva emendam sem fresta: nenhuma linha fina de outra cor aparece na emenda (nem em cima nem embaixo da faixa amarela).

## Altura da tela no celular
- O palco do hero e o canvas da lata usam a altura da tela com a barra do navegador recolhida (100lvh). Ao rolar, a barra some e volta sem abrir faixa creme embaixo e sem mudar o enquadramento da lata, que fica cortada embaixo nos cards como no desktop.
- Os controles do sabor ficam acima da barra quando ela está aberta.
