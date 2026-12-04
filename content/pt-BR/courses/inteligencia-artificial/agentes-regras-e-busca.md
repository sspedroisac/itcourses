# Agentes, Regras e Busca

Um agente recebe informações do ambiente e escolhe ações. Um robô de estoque observa sua posição, escolhe um movimento e verifica se chegou à prateleira correta.

## Regras para escolher uma ação

Uma regra associa uma condição a uma ação. Por exemplo, se o corredor à frente estiver bloqueado, o robô pode parar. Regras são fáceis de inspecionar, mas uma lista de decisões locais pode ser insuficiente para escolher um caminho até o destino.

## Busca para planejar

Para planejar um trajeto, represente a posição como um **estado**, cada deslocamento permitido como uma **ação** e a chegada ao destino como o **objetivo**. Use um grafo para representar os pontos e caminhos disponíveis.

Se todos os deslocamentos tiverem o mesmo custo, a busca em largura encontra um caminho de menor número de passos em um grafo finito. Quando os custos são diferentes, o caminho com menos passos pode custar mais.

## Exercício

Considere dois caminhos de A até D:

- A → B → D, com custos 1 e 5.
- A → C → E → D, com custos 1, 1 e 1.

Qual caminho tem menos deslocamentos? Qual tem menor custo total?

**Conferência.** O primeiro tem dois deslocamentos e custa 6. O segundo tem três deslocamentos e custa 3. A escolha depende do que você definiu como custo.

## Estado precisa carregar a informação relevante

Se o robô tem pouca bateria, duas visitas ao mesmo ponto podem levar a decisões diferentes. Um estado que guarda apenas a posição trataria essas visitas como idênticas. Acrescente a carga restante quando ela altera as ações permitidas. Em compensação, mais estados aumentam a memória que a busca pode exigir.

Na busca em largura, marque um estado quando ele entra na fila para evitar enfileirar repetidamente a mesma posição. Em busca ponderada, registre o melhor custo conhecido e atualize a rota se aparecer um caminho mais barato.
