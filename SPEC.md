# SPEC — Órbita

Comportamento esperado do site. Mudou algo aqui: atualize os testes em `tests/` e só depois o código.

## 1. Abertura (loading)
- Ao abrir, a tela inteira fica coberta pela abertura, com uma contagem regressiva 3, 2, 1 (cerca de 0,6 s por número).
- A contagem só termina quando as fontes e os rótulos da lata estão prontos; o mínimo total é de ~2,4 s.
- No fim, o foguete decola e a abertura sobe junto com ele, revelando a tela pedida na URL.
- A rolagem fica travada durante a abertura.
- `?pronto` pula a abertura. Com `prefers-reduced-motion`, a contagem vira um único número e a abertura some com um fade curto.

## 2. Telas e rotas
- As telas são: `inicio`, `sabores`, `missao`, `onde`.
- A rota vem do hash: `""`, `"#"`, `"#/"` → `inicio`; `"#/sabores"` → `sabores`; barras extras e maiúsculas são aceitas (`"#/Sabores/"` → `sabores`). Hash desconhecido → `inicio`.
- Trocar de tela passa pela transição do foguete (seção 3). Pedir a tela atual não faz nada.
- Ao trocar, a nova tela abre no topo, o título da aba muda e o foco vai para o título da tela (acessibilidade).
- Cliques durante uma transição são ignorados até ela terminar; a última tela pedida vence.

## 3. Transição entre telas
- Um foguete atravessa a tela em diagonal (de baixo à esquerda para cima à direita) e deixa um rastro de três faixas (rosa, amarelo e tinta espacial) que cobre a tela inteira.
- Com a tela coberta, o conteúdo é trocado; depois as faixas saem pelo outro lado, a de tinta primeiro.
- Cobrir e descobrir levam ~0,5 s cada. Com `prefers-reduced-motion`, vira um fade de 0,2 s.

## 4. Lata 3D (product flip)
- A seção da lata fica presa na tela enquanto a rolagem gira a lata no eixo vertical.
- Há 4 sabores, em ordem: limão, laranja, uva, guaraná. O sabor `i` fica de frente quando o ângulo é `i × 180°`.
- A lata é um cilindro de fatias. Cada fatia mostra o sabor cujo momento de ficar de frente está mais próximo; ela só troca de sabor quando está de costas (escondida), então a troca nunca aparece.
- O sabor atual é o arredondamento de `ângulo / 180`, limitado entre 0 e 3. Quando muda, o chão da página e o painel de texto mudam juntos.

## 5. Genie scroll
- Os cards do "Diário de bordo" se espremem como uma janela minimizando quando a rolagem está rápida, e voltam ao normal quando ela para.
- A intensidade vai de 0 a 1, proporcional à velocidade, e satura numa velocidade alta. Rolando para baixo, o card se estreita embaixo; rolando para cima, em cima.
- Com `prefers-reduced-motion`, não há deformação.

## 6. Onde achar
- O formulário pede cidade e e-mail. Sem cidade ou com e-mail inválido, mostra o erro junto do campo e não confirma.
- Válido: mostra a confirmação na própria tela, dizendo que nesta demonstração nada é enviado.
