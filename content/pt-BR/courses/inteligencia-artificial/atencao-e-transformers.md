# Atenção e Transformers

Uma camada de atenção constrói representações que incorporam informação de outras posições. Em atenção escalada por produto escalar, cada posição produz uma consulta, uma chave e um valor. Compare a consulta com as chaves para calcular pesos. Depois, some os valores ponderados.

## Calcule uma atenção simplificada

Se a consulta e as chaves forem escalares, com consulta 1 e chaves 2 e 0, os escores são 2 e 0. A softmax transforma esses escores em pesos próximos de 0,88 e 0,12. Para valores 10 e 4, a saída é aproximadamente `0,88 × 10 + 0,12 × 4 = 9,28`. Com chaves de dimensão maior, a atenção escalada divide os escores pela raiz quadrada dessa dimensão antes da softmax.

## Monte a ideia de um bloco

Um bloco Transformer combina atenção e uma rede de transformação aplicada a cada posição, usando conexões residuais e normalização. Múltiplas cabeças calculam atenções com projeções próprias. A arquitetura precisa de informação posicional para distinguir ordens diferentes dos mesmos tokens.

Na geração causal de texto, a posição só pode consultar posições permitidas pelo contexto causal. A máscara impede que o treinamento use tokens futuros para prever o próximo. Atenção indica como valores foram misturados em uma camada. Interpretar os pesos como justificativa completa de uma resposta exige cuidado.

## Exercício comentado

Inverta as chaves do exemplo sem trocar os valores. Os pesos passam a 0,12 e 0,88, e a saída fica perto de 4,72. A chave controla quanto seu valor contribui para a mistura.

Leitura complementar no artigo que apresenta a arquitetura. [Attention Is All You Need](https://arxiv.org/abs/1706.03762)
