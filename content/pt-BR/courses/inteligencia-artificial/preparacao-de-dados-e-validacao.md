# Preparação de Dados e Validação

O primeiro passo é definir a unidade de análise e o momento da previsão. Para triagem, a unidade pode ser um chamado e o momento pode ser a sua abertura. Uma variável só entra no modelo se estiver disponível nesse momento.

## Separe antes de transformar

1. Identifique chamados repetidos ou ligados ao mesmo incidente.
2. Separe treinamento, validação e teste por incidente. Use ordem temporal se o objetivo for prever chamados futuros.
3. Estime mediana, média, desvio e vocabulário somente no treinamento. Aplique as mesmas transformações aos demais conjuntos.
4. Registre quantos dados faltam e compare essa taxa entre os conjuntos.

Exemplo: tempos de espera de treinamento são 2, 4 e 12 minutos. O teste contém 30 minutos e um valor ausente. A mediana de treinamento é 4, portanto o valor ausente do teste é preenchido com 4. Calcular a mediana usando também o 30 contaminaria o procedimento.

## Use validação cruzada quando fizer sentido

Com cinco partições, treine em quatro e valide na restante, alternando a partição de validação. Reajuste o pré-processamento em cada rodada. Se houver grupos ou ordem temporal, a separação das partições precisa respeitar essas relações. Use a média e a variação das métricas para comparar modelos e mantenha o teste final separado.

## Exercício comentado

Um classificador usa a coluna equipe_final e obtém excelente resultado. A triagem ocorre antes de o atendimento ser resolvido. Retire a coluna e reavalie todo o fluxo. Filtre também colunas derivadas dela. O sinal pode ser forte justamente porque revela a resposta que o modelo deveria prever.
