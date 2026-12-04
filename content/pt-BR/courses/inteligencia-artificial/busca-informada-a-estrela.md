# Busca Informada e A*

Na busca de custo uniforme, o próximo estado a explorar é aquele com menor custo acumulado desde a origem. O algoritmo A* também considera uma estimativa do custo restante. Sua prioridade é `f(n) = g(n) + h(n)`, em que `g` é o custo já percorrido e `h` é a heurística. O custo final continua sendo a soma dos custos reais das arestas.

## Trace uma execução

Considere os caminhos S → A → T e S → B → T. Os custos são 2 e 4 pelo primeiro caminho, 3 e 1 pelo segundo. Use `h(A) = 2`, `h(B) = 1` e `h(T) = 0`.

| Etapa | Fronteira após expandir | Próxima decisão |
| --- | --- | --- |
| Expande S | A com f = 4, B com f = 4 | Em caso de empate, escolha A |
| Expande A | B com f = 4, T com f = 6 | Explore B antes de aceitar T |
| Expande B | T com f = 4 | Retire T da fronteira e finalize |

O custo ótimo é 4. Encerrar ao **gerar** T a partir de A retornaria 6 antes de considerar um caminho melhor. Guarde o menor `g` conhecido para cada estado e atualize também o predecessor quando encontrar uma rota mais barata.

## Quando a estimativa é confiável

Uma heurística admissível nunca superestima o custo restante. Uma heurística consistente também satisfaz `h(n) ≤ custo(n, m) + h(m)` em cada aresta. Em um grafo finito com custos não negativos e uma heurística consistente que vale zero no destino, A* pode encerrar quando retira o objetivo da fronteira. Com uma heurística admissível, porém inconsistente, a implementação em grafo precisa permitir reabrir estados quando encontrar custos melhores.

## Exercício comentado

Troque `h(B)` por 5 e refaça a tabela. B passa a ter prioridade 8, e T pode sair primeiro com custo 6. A estimativa de 5 supera o custo real restante de 1. Esse exemplo mostra por que uma heurística aparentemente informativa pode eliminar a garantia de encontrar a melhor rota.
