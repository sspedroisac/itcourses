# Privacidade, Vieses e Supervisão Humana

A qualidade de uma previsão depende também dos dados disponíveis, de quem aparece nos exemplos e de como o resultado será usado. Antes de colocar um sistema em uso, analise quem pode ser afetado por seus erros.

## Limite o uso de dados

Use exemplos fictícios em atividades de estudo. Em um projeto real, identifique os campos necessários para a tarefa e verifique quem pode consultar as entradas, saídas e registros de execução. Um texto aparentemente comum pode incluir dados de contato, credenciais ou informações internas.

## Analise as diferenças de desempenho

Um classificador treinado apenas com mensagens longas e formais pode ter dificuldade com abreviações e frases curtas. Compare os resultados em grupos de exemplos relevantes para o problema. Se um grupo tiver poucos casos, registre a incerteza e amplie a amostra antes de generalizar.

## Defina quando encaminhar para revisão

Estabeleça critérios claros para encaminhamento humano. Um chamado ambíguo ou com informações insuficientes pode ir para revisão. Documente o erro, a decisão adotada e como a pessoa afetada pode pedir correção quando isso se aplicar ao processo.

## Exercício

Um sistema acerta 92 de 100 chamados longos e 6 de 10 chamados curtos. Calcule o desempenho de cada grupo e proponha um próximo passo.

**Conferência.** As taxas observadas são 92% e 60%. Reúna mais exemplos curtos, revise os erros e avalie se encaminhá-los para revisão humana reduz o impacto enquanto você testa melhorias.

## Modele a revisão como parte do sistema

Documente o que a pessoa revisora recebe, quanto tempo tem e como registrar discordâncias. Por exemplo, em um chamado com classificação automática, mostre a mensagem original e a categoria proposta. Permita editar a categoria e registrar um motivo curto.

Acompanhe também a carga da equipe. Reduzir encaminhamentos incorretos transferindo todos os chamados para revisão pode restaurar o gargalo original. Compare taxa de revisão, tempo de atendimento e frequência de correções antes de mudar o limiar de automação.
