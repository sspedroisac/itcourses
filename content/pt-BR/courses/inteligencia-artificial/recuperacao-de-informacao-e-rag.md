# Recuperação de Informação e RAG

Uma aplicação com geração aumentada por recuperação, ou RAG, busca informação externa antes de gerar uma resposta. Ela pode usar documentos atualizados sem repetir o treinamento do modelo a cada mudança na base.

## Divida o fluxo em etapas testáveis

1. **Indexação.** Divida os documentos em trechos coerentes e guarde identificador, título e versão.
2. **Recuperação.** Busque candidatos por termos, vetores ou uma combinação das duas abordagens.
3. **Composição.** Envie a pergunta e os trechos selecionados ao modelo. Preserve suas referências.
4. **Verificação.** Confira se as afirmações importantes têm suporte e permita uma resposta de informação insuficiente.

Suponha que a busca retorne duas políticas de reembolso, uma antiga e uma vigente. Mesmo com uma busca semanticamente correta, o sistema pode gerar um prazo errado se não preservar as versões e escolher o documento aplicável.

## Laboratório sem API

Prepare três trechos fictícios. D1 descreve recuperação de acesso por e-mail. D2 descreve cobrança duplicada. D3 informa que anexos muito grandes são recusados. Faça quatro perguntas, uma por trecho e outra sobre um prazo ausente em todos eles. Para cada pergunta, anote o documento correto e faça uma busca manual por palavras-chave antes de redigir a resposta.

Calcule a fração das três perguntas respondíveis para as quais o documento correto ficou em primeiro lugar. Para a quarta, verifique se a resposta registra ausência de informação. Assim você mede separadamente a seleção do trecho e a decisão de responder.

## Exercício comentado

Uma resposta cita D2 em uma pergunta sobre cobrança, mas inventa um prazo. A recuperação pode ter funcionado. O erro está na geração ou na verificação, e ajustar só a busca talvez não produza melhora.

Leitura complementar sobre a combinação de recuperação e geração. [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401)
