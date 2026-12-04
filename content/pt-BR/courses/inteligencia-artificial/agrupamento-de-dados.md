# Agrupamento de Dados

O agrupamento procura padrões sem rótulos fornecidos. Em k-means, você escolhe um número `k` de grupos. O método alterna a atribuição de cada ponto ao centroide mais próximo e o recálculo de cada centroide como a média dos pontos do grupo.

## Faça uma iteração com papel

Use os valores 1, 2, 8 e 9, com centroides iniciais em 1 e 8. Os pontos 1 e 2 pertencem ao primeiro grupo. Os outros dois pertencem ao segundo. Os novos centroides são 1,5 e 8,5. Uma nova atribuição mantém os grupos.

A função objetivo soma os quadrados das distâncias de cada ponto ao seu centroide. Depois da atualização, cada ponto fica a 0,5 unidade do seu centroide, somando 1 no total. Isso mede a compactação dos grupos, não a utilidade deles para a equipe.

## Escolha uma representação coerente

Se a distância usa tempo em segundos e uma nota de 1 a 5, o tempo pode dominar as atribuições. Considere normalizar as escalas e avalie se as variáveis descrevem o tipo de semelhança procurado. K-means é sensível à inicialização e pode encontrar divisões pouco úteis quando os grupos têm formas irregulares ou densidades muito diferentes.

## Exercício comentado

Acrescente o ponto 21 e mantenha os centroides anteriores como início. Ele entra no segundo grupo, cujo novo centroide passa a `(8 + 9 + 21) / 3 ≈ 12,67`. O deslocamento mostra por que valores extremos podem mudar a representação de todo um grupo.
