# Redes Neurais e Aprendizado Profundo

Uma rede neural combina operações em camadas. Cada unidade transforma números recebidos da camada anterior usando pesos ajustáveis e uma função de ativação. Em conjunto, as camadas podem representar relações mais complexas entre a entrada e a saída.

## Treinamento em quatro passos

1. Passe uma entrada pela rede e obtenha uma previsão.
2. Compare a previsão com a resposta esperada usando uma função de perda.
3. Use a retropropagação para calcular como os pesos influenciam a perda.
4. Atualize os pesos com um método de otimização e repita o processo.

O aprendizado profundo usa redes com múltiplas camadas de transformação. Em uma aplicação de visão, por exemplo, algumas camadas podem responder a padrões locais, enquanto as seguintes combinam informações para ajudar a classificar a imagem.

## Quando testar uma rede

Redes neurais são úteis em muitas tarefas com texto, áudio ou imagens. Um conjunto pequeno de dados tabulares pode justificar começar por regras ou por um modelo mais simples. Compare alternativas com o mesmo teste e considere o custo de treinamento e manutenção.

## Exercício

Você precisa distinguir fotos de etiquetas legíveis e ilegíveis. Em um teste, o modelo erra principalmente fotos no escuro. Proponha um experimento para descobrir se a qualidade da imagem é parte do problema.

**Conferência.** Separe fotos claras e escuras e compare as taxas de erro. Inclua novos exemplos de ambos os grupos no teste e registre se a diferença persiste. A acurácia geral pode esconder o desempenho ruim em um deles.

## Inspecione uma unidade

Considere as entradas `(2, 1)`, pesos `(0,4, −0,6)` e viés `0,1`. A soma ponderada é `0,4 × 2 − 0,6 × 1 + 0,1 = 0,3`. Com ReLU, definida como o máximo entre zero e sua entrada, a saída é 0,3. Se a segunda entrada passar de 1 para 2, a soma fica −0,3 e a saída passa a zero.

Sem uma transformação não linear, empilhar camadas lineares com viés equivale a compor transformações afins. Funções como ReLU permitem à rede representar relações que essa pilha linear não capta.
