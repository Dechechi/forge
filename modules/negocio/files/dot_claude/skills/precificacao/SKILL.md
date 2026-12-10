---
name: precificacao
description: Estratégia de preço e planos com benchmarks, métrica de valor, custos unitários, margens e cenários de receita. Use quando o usuário falar em preço, planos, assinatura, freemium ou monetização.
argument-hint: [produto ou plano em questão]
context: fork
agent: estrategista-negocio
---

Precificação para: $ARGUMENTS (se vazio, o produto em docs/produto/VISAO.md).

1. Leia a visão e a pesquisa de mercado mais recente em docs/negocio/. Sem pesquisa, levante antes os preços dos concorrentes, com fonte.
2. Escolha a métrica de valor (por usuário, por uso, por conta, por recurso) e explique por que ela acompanha o valor percebido.
3. Custos unitários por usuário ativo: infraestrutura, APIs e chamadas de IA, taxas de pagamento, impostos e suporte. Premissas explícitas numa tabela.
4. Proponha 2 ou 3 estruturas de planos (gratuito ou teste, níveis) com preço, limites e margem bruta estimada.
5. Cenários de receita para 12 meses (conservador, base, otimista) e, havendo dados, LTV, CAC e payback.
6. Recomendação, riscos e como validar o preço antes de cobrar de verdade.

Salve em docs/negocio/precificacao-<data de hoje>.md e devolva a recomendação em cinco linhas.
