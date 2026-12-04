# Como os Modelos Aprendem com Dados

No aprendizado supervisionado, cada exemplo de treinamento tem uma entrada e uma resposta esperada, chamada **rótulo**. Para classificar chamados, a mensagem é a entrada, e a categoria atribuída pela equipe é o rótulo.

## Entradas, alvos e tipos de tarefa

- **Classificação.** Prevê uma categoria, como acesso ou cobrança.
- **Regressão.** Estima um valor numérico, como o tempo de espera.
- **Agrupamento.** Procura grupos de exemplos semelhantes sem exigir rótulos. Os grupos ainda precisam ser interpretados.

Durante o treinamento, um modelo supervisionado ajusta seus parâmetros para reduzir uma medida de erro nos exemplos apresentados. Durante a **inferência**, o modelo treinado recebe uma nova entrada e produz uma previsão.

## O que pode dar errado

Um modelo pode memorizar detalhes dos exemplos e errar em casos novos. Esse comportamento é chamado **sobreajuste**. Há também **vazamento de dados** quando a entrada contém informação que só estaria disponível depois da previsão. Por exemplo, usar a equipe que encerrou o chamado para prever para qual equipe ele deve ir.

## Exercício

Você tem mensagens de suporte, prioridades atribuídas na abertura e o horário de encerramento. Ao prever o tempo de resolução de um novo chamado, quais campos podem ser entradas?

**Conferência.** A mensagem e a prioridade podem ser usadas se estiverem disponíveis no momento da previsão. O horário de encerramento ajuda a calcular o alvo no histórico, mas não pode entrar como dado de um chamado ainda aberto.

## Diagnostique o treinamento com dois conjuntos

Se o erro for alto no treinamento e na validação, teste se as variáveis contêm sinal para a tarefa e se o modelo consegue representá-lo. Se o erro for baixo no treinamento e alto na validação, verifique sobreajuste e diferenças de distribuição antes de aumentar a complexidade.

Registre o desempenho conforme acrescenta exemplos de treinamento. Se a validação melhorar com mais dados, experimente ampliar a coleta. Se as duas curvas estabilizarem em erro alto, reavalie os rótulos, a representação e a própria formulação da tarefa.
