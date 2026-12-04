# Probabilidade e Decisão

Saber que um sinal ocorre com frequência em chamados urgentes não basta para descobrir quantos chamados com esse sinal são urgentes. A primeira pergunta condiciona a probabilidade à urgência. A segunda condiciona ao sinal observado.

## Calcule com frequências

Em 1.000 chamados, 50 são urgentes. Um detector marca 40 desses 50 e também marca 95 dos 950 não urgentes.

| Estado real | Marcados | Não marcados |
| --- | ---: | ---: |
| Urgentes | 40 | 10 |
| Não urgentes | 95 | 855 |

Entre os urgentes, o detector captura 40 de 50, ou 80%. Entre os marcados, apenas 40 de 135 são urgentes, cerca de 29,6%. A maioria dos chamados marcados não é urgente porque a classe de urgência é rara.

## Decida com base no impacto

Suponha que revisar uma marcação indevida custe 1 minuto e deixar passar uma urgência tenha custo equivalente a 15 minutos. Nesse exemplo simplificado, o detector gera `95 × 1 + 10 × 15 = 245` minutos de custo. Nunca marcar gera `50 × 15 = 750`. Sempre marcar gera 950. A comparação depende dos custos assumidos e da proporção de urgências.

## Exercício comentado

Se o custo de perder um urgente cair para 2 minutos, refaça a comparação. O detector teria custo 115 e nunca marcar custaria 100. Os resultados do detector são os mesmos. O que mudou foi a decisão mais adequada aos custos do cenário.
