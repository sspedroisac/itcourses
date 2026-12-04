# Como Avaliar um Modelo

Uma avaliação estima como o modelo se sai em exemplos que ficaram fora do seu treinamento. Para isso, guarde um conjunto de teste antes de começar a ajustar a solução.

## Separe os dados de acordo com o uso

Use o conjunto de **treinamento** para ajustar o modelo e o de **validação** para comparar versões ou ajustar decisões. Reserve o conjunto de **teste** para a avaliação final. Se vários registros vierem do mesmo chamado, mantenha-os no mesmo conjunto. Se o modelo vai prever eventos futuros, considere um teste com dados posteriores aos do treinamento.

## Compare com uma referência

Imagine 100 chamados de teste, dos quais 90 são de acesso. Um classificador que sempre responde «acesso» obtém 90% de acurácia, mesmo errando todos os casos das outras categorias. Compare sua solução com uma referência simples e observe o resultado por classe.

Para uma categoria específica, **precisão** responde quantas previsões daquela categoria estavam corretas. **Revocação** responde quantos casos reais daquela categoria foram encontrados.

## Exercício

Uma solução marcou 12 chamados como cobrança. Desses, 9 eram realmente de cobrança. Havia 15 chamados de cobrança no total. Calcule a precisão e a revocação dessa categoria.

**Conferência.** A precisão é 9 ÷ 12 = 75%. A revocação é 9 ÷ 15 = 60%. Revise os seis casos reais que a solução deixou passar e procure padrões nos erros.

## Compare classes e erros assimétricos

Da matriz de confusão, leia cada linha como a classe real e cada coluna como a prevista. Uma célula fora da diagonal revela o tipo de troca. Misturar acesso e cobrança pode afetar uma equipe diferente de enviar ambos para revisão.

A média macro atribui o mesmo peso a cada classe, inclusive às raras. Já uma agregação por quantidade de exemplos dá mais influência às classes comuns. Apresente os tamanhos de cada grupo junto às métricas. Uma taxa de 100% obtida em dois casos tem uma interpretação diferente de 100% em duzentos.
