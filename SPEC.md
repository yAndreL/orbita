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
- O hero fica preso enquanto a rolagem conta uma pequena história (cerca de 5 telas de rolagem):
  1. **Parado:** fundo da cor do sabor, lata 3D grande e inclinada no centro, ilustrações animadas nas bordas (ver seção 5), e embaixo os botões ← → com a pílula do nome do sabor.
  2. **A lata segue o mouse:** inclina na direção do ponteiro (até ~12°) e volta ao centro quando o ponteiro sai. Em telas de toque, não há esse efeito.
  3. **Rolando:** as ilustrações saem voando para fora da tela; o fundo colorido sobe com a borda de baixo curva e revela o creme; a lata endireita e desce até a base da tela, mostrando a tampa.
  4. **A pergunta:** "ÓRBITA? REFRI? DE QUE PLANETA VOCÊ VEIO?" e "(a gente explica)" aparecem no meio; o lacre da lata abre e sobem bolhas.
  5. **Os cards:** a pergunta sai inclinando e uma fileira de cards inclinados (os itens do Diário de bordo, cada um com pílula de título, texto e ícone) atravessa a tela da direita para a esquerda, por cima da lata.
  6. **A frase em arco:** "GÁS QUE SOBE ATÉ A LUA" passa em curva enquanto a lata afunda e sai pela base.
- **Carrossel de sabores:** ← e → trocam o sabor em laço (depois do guaraná vem o limão). A lata gira meia volta até o próximo sabor (o rótulo troca de costas), o chão muda de cor e a fruta da ilustração troca. Setas do teclado ← → fazem o mesmo quando o hero está na tela.
- O sabor `n` do carrossel é `n mod 4` (limão, laranja, uva, guaraná), e a lata fica de frente para ele no ângulo `n × 180°`.
- Com `prefers-reduced-motion`, as ilustrações ficam paradas, a lata não segue o mouse nem balança, e as etapas só se movem junto com a rolagem da pessoa (nada anda sozinho).
- Sem WebGL, aparece a lata em 2D (o rótulo do sabor atual).

## 5. Ilustrações do hero
- Desenhos próprios, chapados, com degradê nas flores, animados em laço suave enquanto o hero está na tela:
  - **Zuzu, o alienígena** (borda esquerda): pisca a cada poucos segundos, acena com a mão e a antena balança.
  - **Flores-estrela** (duas ou três): balançam no caule.
  - **Fruta do sabor** sobre uma estrela que explode: limão, laranja, uva ou guaraná; balança e troca junto com o sabor.
  - **Planeta com anel** na frente de um sol: boia.
  - **Escotilha** oval com o espaço e estrelas passando.
  - **Tito**, o astronauta: flutua e acena.
- Cada movimento usa só transform e opacity e para quando o hero sai da tela.

## 6. Início — depois do hero
- **Duas janelas:** dois painéis lado a lado, ilustrados (lata e planetas), no lugar das fotos da referência.
- **SABORES:** a palavra gigante com as letras nas cores dos sabores e um parágrafo curto.
- **Carrossel de produtos:** "Sabores da casa", setas ← → e o botão "Ver todos os sabores" (vai para `#/sabores`); um painel por sabor, na cor dele, com o nome e a lata.
- **Chamada:** "VOCÊ BEBERIA TODO DIA?" em arco, o foguete com rastro e o botão "Pedir Órbita na minha cidade" (vai para `#/onde`).
- **Rodapé com joguinho:** o Tito corre sobre uma linha e asteroides vêm na direção dele; Espaço (ou toque no botão) faz ele pular. Bateu, o placar zera e recomeça. O jogo só roda enquanto o rodapé está na tela. Com `prefers-reduced-motion`, o jogo só começa quando a pessoa aperta o botão.

## 7. Onde achar
- O formulário pede cidade e e-mail. Sem cidade ou com e-mail inválido, mostra o erro junto do campo e não confirma.
- Válido: mostra a confirmação na própria tela, dizendo que nesta demonstração nada é enviado.
