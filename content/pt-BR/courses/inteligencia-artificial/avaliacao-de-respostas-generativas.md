# Avaliação de Respostas Generativas

Tarefas abertas admitem mais de uma resposta aceitável. Para compará-las, registre o que a resposta precisa cumprir e quais erros inviabilizam seu uso.

## Use critérios independentes

| Critério | Como avaliar |
| --- | --- |
| Correção | Os fatos exigidos foram expressos corretamente? |
| Apoio na fonte | Cada afirmação relevante pode ser conferida no material fornecido? |
| Completude | A resposta inclui as informações indispensáveis? |
| Formato | A saída segue a estrutura exigida pela aplicação? |
| Abstenção | O sistema admite quando falta informação suficiente? |

Em uma comparação inicial, aplique a mesma rubrica aos mesmos casos para duas versões. Inclua entradas curtas, ambíguas, longas e exemplos sem resposta. Separe notas de formato das notas de conteúdo. Uma saída pode estar em JSON válido e conter uma informação inventada.

## Defina casos de bloqueio

Considere um resumo em dez casos. A versão A entrega dez respostas bem formatadas, mas inventa um prazo em duas. A versão B entrega nove bem formatadas e sinaliza falta de informação nos casos ambíguos. Se inventar prazo for erro crítico, o relatório precisa destacar esses dois erros, mesmo que a média da versão A seja alta.

## Exercício comentado

Escreva uma rubrica binária para extrair categoria e justificativa de um chamado. Defina um ponto por categoria correta e um por justificativa sustentada pela mensagem. Configure a saída com evidência inventada como falha crítica. Aplique a rubrica a duas respostas e registre as diferenças em vez de guardar apenas a soma.
