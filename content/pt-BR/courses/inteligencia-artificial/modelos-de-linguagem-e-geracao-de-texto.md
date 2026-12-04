# Modelos de Linguagem e Geração de Texto

Modelos de linguagem processam texto em **tokens**, unidades que podem representar palavras, partes de palavras ou outros símbolos. Um modelo autorregressivo gera texto repetindo uma operação: prever uma distribuição de possíveis próximos tokens e selecionar um deles de acordo com o método de geração.

## Por que o contexto importa

Ao pedir um resumo, você fornece tanto uma instrução quanto o texto a resumir. O modelo usa o contexto recebido para gerar a saída. Se partes do documento ficarem de fora, elas não podem servir de evidência direta para aquele resumo.

Em sistemas com recuperação de informações, a aplicação busca trechos de uma base e os inclui no contexto. Essa abordagem é conhecida como **RAG**. Ainda é preciso testar se a busca encontra os trechos certos e se a resposta respeita o que eles dizem.

## Fluência e verificação

Um modelo pode gerar uma resposta convincente com dados ou justificativas inventados. Isso é frequentemente chamado de alucinação. Se a saída mencionar um prazo, um valor ou uma regra, confira esses detalhes na fonte antes de usá-los.

## Exercício

Imagine que um manual diga apenas que «pedidos de reembolso são analisados pelo financeiro». Um resumo produzido pelo modelo promete resposta em cinco dias. Qual parte pode ser sustentada pelo manual?

**Conferência.** O manual sustenta quem analisa o pedido. O prazo deve ser marcado como não informado até existir uma fonte que o confirme.

## Geração e treinamento têm funções diferentes

No treinamento causal, o objetivo é atribuir alta probabilidade ao token que de fato segue cada prefixo dos exemplos. Durante a geração, o contexto cresce à medida que o modelo escolhe cada token. Escolher sempre o token mais provável é decodificação gulosa. Amostrar conforme a distribuição pode gerar variantes diferentes para a mesma entrada.

A temperatura modifica a distribuição antes da amostragem. Abaixá-la concentra probabilidade nos tokens mais prováveis. Isso muda a variação textual, mas não verifica a resposta. Compare estratégias de geração em um conjunto fixo de tarefas e meça a proporção de afirmações sustentadas pelas fontes.
