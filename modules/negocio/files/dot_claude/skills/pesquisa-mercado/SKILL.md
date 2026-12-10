---
name: pesquisa-mercado
description: Pesquisa de mercado com fontes: concorrentes, tamanho de mercado, público, tendências e oportunidades. Use quando o usuário pedir análise de mercado, de concorrência ou validação de uma ideia.
argument-hint: [produto ou segmento]
context: fork
agent: estrategista-negocio
---

Pesquisa de mercado para: $ARGUMENTS (se vazio, o produto descrito em docs/produto/VISAO.md).

1. Concorrentes diretos e indiretos (até 8): proposta, público, preço, pontos fortes e fracos. Tabela.
2. Tamanho e dinâmica do mercado: TAM, SAM e SOM com o método e as fontes; marque o que é estimativa.
3. Público: segmentos, dores, como resolvem hoje, sinais de disposição a pagar.
4. Tendências e riscos: regulação, dependência de plataforma, sazonalidade, movimentos dos concorrentes.
5. Onde dá para se diferenciar e três hipóteses para testar, cada uma com o experimento mais barato.

Salve em docs/negocio/pesquisa-mercado-<data de hoje>.md com a lista de fontes no fim.
Devolva os 5 achados que mais mudam decisões, em ordem de impacto.
