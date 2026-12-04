# Classificação, Limiar e Custos

Um classificador pode produzir uma pontuação e deixar a decisão para uma regra de limiar. Na regressão logística binária, a função sigmoide transforma a combinação linear de variáveis em uma saída entre 0 e 1. Para interpretar a saída como probabilidade confiável, é preciso avaliar a calibração com dados separados.

## Compare duas regras de decisão

| Chamado | Pontuação de urgência | Urgente de fato |
| --- | ---: | --- |
| A | 0,93 | Sim |
| B | 0,72 | Não |
| C | 0,64 | Sim |
| D | 0,37 | Sim |
| E | 0,20 | Não |

Com limiar 0,7, A e B são marcados. A precisão é 1/2 e a revocação é 1/3. Com limiar 0,35, A, B, C e D são marcados. A precisão é 3/4 e a revocação é 3/3. Nesse pequeno exemplo, ambos os indicadores melhoram, mas na prática a precisão pode cair quando o limiar diminui.

## Separe seleção e avaliação

Escolha o limiar na validação. Compare custo, carga de revisão e desempenho por categoria. Use o teste para estimar o resultado da política já definida. Uma faixa intermediária também pode ser reservada para revisão, desde que a equipe consiga atender ao volume previsto.

## Exercício comentado

Use limiar 0,65. A e B ainda são as únicas marcações. C tem 0,64 e fica abaixo da regra. Ao comparar limiares, avalie quais casos de fato mudaram de decisão, pois reduzir o valor numérico pode deixar o resultado idêntico.
