# Projeto Final — Triagem de Chamados

Construa um sistema que classifica chamados fictícios em **Acesso**, **Cobrança**, **Falha técnica** ou **Revisão humana**. Compare uma referência simples com sua solução em uma amostra fixa. O laboratório pode ser feito à mão ou com Python 3, sem bibliotecas externas.

## 1. Defina a política

- **Acesso:** o chamado descreve bloqueio, senha ou autenticação.
- **Cobrança:** o problema envolve fatura, pagamento ou débito.
- **Falha técnica:** a pessoa relata erro de funcionamento do produto.
- **Revisão humana:** faltam detalhes ou há problemas de categorias diferentes.

Use estes exemplos para desenvolver as regras: «Esqueci minha senha» (Acesso), «Minha fatura veio em dobro» (Cobrança), «O app fecha ao salvar» (Falha técnica) e «Preciso de ajuda» (Revisão humana). Acrescente seus próprios exemplos de desenvolvimento, como negações e mensagens que mencionem dois temas.

## 2. Rode uma referência reproduzível

A primeira referência sempre envia para revisão humana. A segunda usa palavras-chave e só automatiza se exatamente uma categoria corresponder. As regras são intencionalmente simples para criar espaço para análise de erros.

```python
import re
from collections import Counter

keywords = {
    "Acesso": {"senha", "login", "bloqueada"},
    "Cobrança": {"fatura", "pagamento", "cobrança"},
    "Falha técnica": {"travou", "erro", "fecha"},
}
review = "Revisão humana"

def classify(message):
    words = set(re.findall(r"\w+", message.casefold()))
    matches = [label for label, terms in keywords.items() if words & terms]
    return matches[0] if len(matches) == 1 else review

test_cases = [
    ("Minha conta está bloqueada.", "Acesso"),
    ("Não consigo entrar na minha conta.", "Acesso"),
    ("A fatura veio com valor a mais.", "Cobrança"),
    ("Houve um débito duplicado no cartão.", "Cobrança"),
    ("A tela travou ao enviar um arquivo.", "Falha técnica"),
    ("A exportação fica carregando para sempre.", "Falha técnica"),
    ("O login falha e a fatura está duplicada.", review),
    ("Podem me ligar?", review),
    ("Não é sobre pagamento, o app fecha sozinho.", "Falha técnica"),
    ("Não reconheço esse pagamento.", "Cobrança"),
    ("Recebo um erro ao tentar redefinir a senha.", "Acesso"),
    ("Quero falar sobre minha conta.", review),
]

def measure(predict):
    matrix = Counter((expected, predict(message))
                     for message, expected in test_cases)
    hits = sum(count for (actual, predicted), count in matrix.items()
               if actual == predicted)
    automatic = sum(count for (_, predicted), count in matrix.items()
                    if predicted != review)
    wrong_automatic = sum(count for (actual, predicted), count in matrix.items()
                          if predicted != review and actual != predicted)
    print("Acertos:", hits, "de", len(test_cases))
    print("Automáticos:", automatic, "| Automáticos incorretos:", wrong_automatic)
    for (actual, predicted), count in sorted(matrix.items()):
        print(f"{actual} → {predicted}: {count}")

measure(lambda message: review)
measure(classify)
```

**Conferência.** A primeira referência acerta 3 de 12 e automatiza zero chamados. A regra acerta 7 de 12 e automatiza quatro, todos corretos nessa amostra. Erros como encaminhar um caso de acesso para revisão são visíveis na matriz. Compare também a **cobertura**, que é a fração de chamados automatizados, e a **precisão entre encaminhamentos automáticos**, que é a fração correta entre os automatizados. Para a primeira referência, essa precisão é indefinida porque nenhum chamado é automatizado.

## 3. Desenvolva uma terceira versão

Explore alguma opção: reconhecer expressões inteiras, separar trechos negados ou atribuir pesos a sinais de cada categoria. Se já tiver acesso a um modelo de linguagem, trate-o como versão opcional e solicite uma categoria acompanhada de justificativa. Use somente dados fictícios.

Anote as regras antes de abrir os resultados de avaliação. Se você usar os doze casos fornecidos para descobrir o que mudar, passe a tratá-los como validação e reserve outro teste final, com situações diferentes. Registre explicitamente qual conjunto foi usado para ajustar cada versão.

## 4. Entregue um relatório de decisão

1. Registre regras, versão e divisão dos dados.
2. Mostre acurácia, cobertura, encaminhamentos automáticos errados e precisão por categoria quando definida.
3. Explique pelo menos dois erros diferentes, como uma negativa que acionou a regra errada e uma descrição que não continha a palavra procurada.
4. Defina quando pedir revisão humana e como medir o resultado após implantação. Descreva uma desvantagem operacional de mandar tudo para revisão.

**Critério de conclusão.** O relatório deve permitir que outra pessoa replique a comparação e entenda por que você escolheu uma política. Uma amostra pequena serve para exercitar a avaliação. Ela não estima com precisão o desempenho em uma central real.
