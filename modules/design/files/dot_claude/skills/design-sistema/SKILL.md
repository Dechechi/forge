---
name: design-sistema
description: Cria ou atualiza o design system do projeto, com PRODUCT.md (público, tom, acessibilidade) e DESIGN.md (tokens, tipografia, componentes), a partir de entrevista, referências e do código existente. Use no começo de um projeto com interface ou quando o visual estiver inconsistente.
argument-hint: [referências: sites ou apps que você admira]
disable-model-invocation: true
---

# Design system

Referências: $ARGUMENTS

1. **Produto.** Se a skill Impeccable estiver instalada, rode `/impeccable init`, que entrevista e escreve o PRODUCT.md. Senão, entreviste com AskUserQuestion: quem usa, em que contexto, a sensação desejada (três adjetivos), o que evitar, requisitos de acessibilidade e o tom dos textos. Escreva o PRODUCT.md.
2. **Inventário.** Se já existe interface, levante cores, fontes, tamanhos, espaçamentos, raios e componentes em uso. Aponte as inconsistências com números (ex.: 14 tons de cinza, 6 tamanhos de fonte).
3. **Direção.** Peça ao designer-ux duas direções visuais coerentes com o PRODUCT.md e as referências, cada uma com paleta, par tipográfico, escala de tamanhos, espaçamento, raio e um exemplo de tela descrito. O usuário escolhe.
4. **Tokens.** Escreva os tokens no formato do projeto (variáveis CSS, tema do Tailwind ou equivalente), com modo claro e escuro e contraste AA conferido. Prefira cores em oklch.
5. **Documento.** Com o Impeccable, rode `/impeccable document` para gerar o DESIGN.md; senão, escreva-o: tokens, tipografia, componentes base (botão, campo, card, tabela, vazio, erro), padrões de layout e o que não fazer.
6. **Decisão.** Registre a direção escolhida com /adr e commite.
