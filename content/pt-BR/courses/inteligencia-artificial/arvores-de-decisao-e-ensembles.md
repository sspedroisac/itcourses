# Árvores de Decisão e Ensembles

Uma árvore divide os exemplos em grupos com regras, como «a mensagem contém referência a pagamento?». Em classificação, uma divisão útil tende a deixar cada grupo com maior concentração de uma classe.

## Meça a qualidade de uma divisão

A impureza de Gini é `1 − soma(pᵢ²)`, onde `pᵢ` é a proporção de cada classe no grupo. Com quatro casos de cobrança e quatro de acesso, a impureza inicial é 0,5.

Uma primeira divisão retorna três casos de cobrança em um grupo e, no outro, um de cobrança e quatro de acesso. O primeiro grupo tem impureza zero. O segundo tem impureza `1 − (1/5)² − (4/5)² = 0,32`. Ponderando pelo tamanho de cada grupo, a divisão resulta em `(3/8) × 0 + (5/8) × 0,32 = 0,20`. A redução é 0,30.

## Controle a complexidade

Limitar a profundidade ou exigir um número mínimo de exemplos por folha reduz a chance de criar regras específicas demais. Ajuste esses limites na validação. Uma floresta aleatória combina muitas árvores treinadas com aleatoriedade nos dados e nas variáveis. Em boosting, os modelos são adicionados em sequência para melhorar a previsão combinada segundo uma função de perda.

## Exercício comentado

Uma segunda divisão separa os oito casos em dois grupos que contêm dois exemplos de cada classe. A impureza ponderada continua 0,5. Entre essas duas divisões, a primeira é preferida pelo critério de Gini. Isso não garante que ela tenha melhor desempenho em dados novos, que precisa ser medido à parte.
