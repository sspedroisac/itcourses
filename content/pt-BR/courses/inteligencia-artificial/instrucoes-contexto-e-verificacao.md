# Instruções, Contexto e Verificação

Uma instrução útil define a tarefa, inclui as informações necessárias e descreve como conferir a saída. Compare «resuma isso» com um pedido que delimita a fonte e explica o que fazer quando ela está incompleta.

## Exemplo de instrução

> Resuma a nota de atendimento abaixo em duas frases. Use apenas os fatos da nota. Informe o problema e a próxima ação, se estiver registrada. Se a ação estiver ausente, escreva «Próxima ação não informada».

Nota fictícia: «O usuário não recebeu o e-mail de confirmação. O atendimento verificou que o endereço cadastrado estava incorreto.»

Uma saída esperada informa a falha no recebimento e registra que a próxima ação não foi informada. Trocar a resposta por «o atendimento reenviou o e-mail» adicionaria um fato que não consta na nota.

## Teste casos diferentes

Monte uma pequena lista com entradas normais, incompletas e contraditórias. Compare as saídas com os fatos esperados e anote erros, omissões ou mudanças de formato. Ao revisar uma instrução, use os mesmos casos para comparar com a versão anterior.

## Exercício

Reescreva o exemplo para extrair três campos: problema, evidência e próxima ação. Produza uma resposta manual de referência e inclua uma segunda nota com a próxima ação explícita. A instrução deve funcionar para as duas notas sem inventar informações.

## Separe instruções e dados

Ao processar um chamado ou trecho de documento, trate o conteúdo recebido como dado a analisar. Delimite a mensagem e descreva quais campos devem ser extraídos. Valide a saída na aplicação, por exemplo rejeitando categorias fora de uma lista conhecida e enviando o caso para revisão.

Uma instrução explícita melhora a consistência, mas ainda é preciso testar mensagens conflitantes e formatos inesperados. Medir formato e fidelidade separadamente ajuda a decidir se o próximo ajuste deve ser na instrução, no contexto ou na validação.
