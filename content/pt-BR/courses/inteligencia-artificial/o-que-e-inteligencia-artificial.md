# O que é Inteligência Artificial

Inteligência artificial (IA) reúne métodos para criar sistemas que executam tarefas como planejar rotas, reconhecer padrões e gerar texto. Aprendizado de máquina é uma área da IA em que o comportamento do modelo é ajustado com base em dados.

## Comece pela tarefa

Pense em uma central de suporte. Um sistema pode encaminhar um chamado, estimar quando ele será resolvido ou rascunhar uma resposta. Cada tarefa exige entradas, resultados e critérios de sucesso diferentes.

| Tarefa | Entrada | Resultado esperado |
| --- | --- | --- |
| Classificar | Descrição do chamado | Categoria como acesso ou cobrança |
| Estimar | Dados de chamados anteriores e informações do chamado atual | Tempo estimado de atendimento |
| Gerar | Descrição do chamado e orientações do suporte | Rascunho de resposta para revisão |

Antes de escolher uma técnica, defina também o custo de errar. Encaminhar um chamado para a equipe errada custa tempo. Enviar uma instrução incorreta diretamente ao usuário pode causar um problema maior.

## Escolha uma solução inicial

Se cada categoria corresponde a uma opção explícita em um formulário, uma tabela de regras pode resolver o encaminhamento. Se as descrições são livres e há exemplos representativos, vale testar um classificador. Se a tarefa pede um texto adaptado a cada situação, um modelo generativo pode produzir um rascunho.

## Exercício

Escolha uma tarefa repetitiva. Escreva uma entrada concreta, a saída esperada, um erro aceitável e um erro que exigiria revisão humana. Para triagem de chamados, um atraso curto pode ser aceitável. Enviar dados de cobrança para a equipe errada pode justificar revisão antes do encaminhamento.

## Escreva um contrato de decisão

Antes da implementação, delimite o campo de atuação. Para um classificador de chamados, o contrato pode ser: recebe descrição e canal na abertura, devolve uma categoria ou pede revisão, e não encerra chamados. Defina quem verifica o resultado e qual ação é tomada em caso de erro.

Compare uma heurística com um modelo na mesma amostra e registre o esforço de manutenção. Uma regra pode ser preferida se empatar no resultado e for mais fácil de revisar. Um modelo pode valer o custo quando cobre paráfrases que o conjunto de regras não consegue acompanhar.
