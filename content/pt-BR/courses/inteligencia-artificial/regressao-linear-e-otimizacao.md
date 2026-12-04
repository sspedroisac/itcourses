# Regressão Linear e Otimização

Uma regressão linear simples prevê `ŷ = b + wx`. O intercepto `b` determina o valor previsto em `x = 0`, e o coeficiente `w` representa a mudança prevista para cada unidade a mais de `x`.

## Calcule um passo de treinamento

Use dois pontos, (1, 3) e (2, 5), e comece com peso e intercepto iguais a zero. Defina a perda como a média dos erros quadráticos. As previsões iniciais são zero. Os erros, definidos como previsão menos valor observado, são −3 e −5.

- Gradiente do peso: `2 × (−3 × 1 − 5 × 2) / 2 = −13`.
- Gradiente do intercepto: `2 × (−3 − 5) / 2 = −8`.
- Com taxa de aprendizado 0,1, subtraia 0,1 vezes cada gradiente. O novo peso é 1,3 e o intercepto é 0,8.

A previsão para x = 2 passa a 3,4. A perda diminui de 17 para 1,685. Uma taxa maior pode ultrapassar o mínimo e aumentar a perda. Diferentes escalas nas variáveis também podem dificultar o ajuste por gradiente.

## Interprete os resíduos

Um resíduo é a diferença entre o valor observado e o previsto. Se os resíduos forem sistematicamente positivos quando o volume de chamados aumenta, o modelo pode estar subestimando a espera nessa faixa. Um gráfico de resíduos por volume ajuda a identificar esse comportamento.

## Exercício comentado

Calcule a previsão para x = 1 após a atualização. Ela vale 2,1. O resíduo é 0,9. Se os dados foram coletados apenas entre x = 1 e x = 2, uma previsão para x = 20 é uma extrapolação sem validação nessa faixa.
