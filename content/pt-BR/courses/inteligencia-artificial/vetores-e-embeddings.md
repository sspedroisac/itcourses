# Vetores e Embeddings

Um vetor representa uma observação por uma lista de números. Em uma representação por contagem, cada posição pode corresponder a uma palavra, e o valor indica quantas vezes ela aparece. Um embedding é uma representação vetorial aprendida que aproxima itens segundo os padrões capturados durante o treinamento.

## Compare com cosseno

O cosseno é o produto escalar dividido pelo produto das normas dos vetores. Use a consulta (1, 1, 0) e dois documentos, A = (1, 0, 0) e B = (0, 1, 1).

- A tem produto escalar 1 com a consulta e norma 1. A similaridade vale aproximadamente 0,71.
- B também tem produto escalar 1, mas a norma é √2. A similaridade vale 0,50.

Como a pontuação normaliza o comprimento, multiplicar um vetor por um escalar positivo mantém seu cosseno com a consulta. O cosseno não é definido para um vetor de norma zero.

## Escolha o método de busca pelo tipo de pergunta

A busca lexical é boa para códigos e siglas exatos. Uma busca com embeddings pode recuperar paráfrases, mas o significado de proximidade depende do modelo e do domínio. Teste os dois métodos em perguntas reais, incluindo códigos de erro e expressões diferentes para o mesmo problema.

## Exercício comentado

Uma busca por «E103» recupera um documento semanticamente parecido para «E130». Compare esse resultado com busca exata por código. Uma forma de melhorar é preservar correspondências exatas como candidatas e usar similaridade semântica para as consultas descritivas.
