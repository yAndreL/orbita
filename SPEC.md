# SPEC — Órbita

Comportamento esperado do site. Mudou algo aqui: atualize os testes em `tests/` e só depois o código.

## 1. Abertura (loading)
- Ao abrir, a tela inteira fica coberta pela abertura: céu escuro e o foguete na base.
- O foguete sobe conforme a página carrega. O progresso (0 a 100%) é a soma dos pesos das tarefas concluídas: fontes (30), rótulos da lata (30) e cena 3D da lata (40). O número aparece embaixo do foguete.
- A altura do foguete segue o progresso de forma suave (nunca desce). As estrelas descem mais rápido quando ele acelera, e a fumaça sai do bocal.
- Em 100% (e com pelo menos ~1,4 s de abertura), o foguete acelera para fora da tela pelo topo e a abertura sobe atrás dele, com a fumaça na borda.
- A rolagem fica travada durante a abertura.
- `?pronto` pula a abertura. Com `prefers-reduced-motion`, não há subida: mostra só o número e some com um fade curto.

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

## 4. Lata 3D
- A lata é um modelo 3D (three.js) de verdade, feito por código: corpo, tampa com anel e fundo giram juntos. Fica numa camada fixa por cima da página e passeia por ela conforme a rolagem.
- Percurso no desktop:
  1. **Início:** a lata aparece à direita, dentro de uma janela que se abre a partir de uma linha fina (clip-path reveal), logo depois da abertura. Parada, ela balança devagar.
  2. **Seção da lata:** a lata vai para o centro, a seção fica presa e a rolagem gira a lata no eixo vertical.
  3. **Diário de bordo:** a lata encolhe para a coluna da esquerda, abaixo do título, e gira devagar com a rolagem.
  4. **Lançamento:** a lata decola pelo topo da tela e some antes do rodapé.
- No celular (até 860 px), a lata faz os passos 1 e 2 e depois sobe e some.
- A lata só aparece na tela Início.
- Há 4 sabores, em ordem: limão, laranja, uva, guaraná. O sabor `i` fica de frente quando o ângulo é `i × 180°`.
- O rótulo é dividido em 36 faixas verticais. Cada faixa mostra o sabor cujo momento de ficar de frente está mais próximo; ela só troca de sabor quando está de costas (escondida), então a troca nunca aparece.
- O sabor atual é o arredondamento de `ângulo / 180`, limitado entre 0 e 3. Quando muda, o chão da página e o painel de texto mudam juntos.
- Com `prefers-reduced-motion`, a lata não passeia nem balança: fica na posição de cada seção e troca de sabor sem girar.
- Sem WebGL, aparece a lata em 2D (o rótulo do sabor atual) no lugar.

## 5. Diário de bordo
- Seis cards em duas colunas, à direita do título. Sem deformação ao rolar.

## 6. Onde achar
- O formulário pede cidade e e-mail. Sem cidade ou com e-mail inválido, mostra o erro junto do campo e não confirma.
- Válido: mostra a confirmação na própria tela, dizendo que nesta demonstração nada é enviado.
