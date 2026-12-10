---
name: design-review
description: Revisão de design de telas alteradas ou indicadas, com detector do Impeccable, capturas em celular e desktop e achados priorizados de P0 a P3. Use antes de declarar uma tela pronta, ao revisar um PR com mudanças visuais ou quando o usuário pedir uma revisão de design.
argument-hint: [rota, componente ou arquivos; vazio = UI alterada no diff]
context: fork
agent: designer-ux
---

Revisão de design de: $ARGUMENTS

Arquivos de interface alterados em relação ao último commit:
!`git diff --name-only HEAD -- '*.tsx' '*.jsx' '*.vue' '*.svelte' '*.css' '*.scss' '*.html' '*.astro' 2>/dev/null | head -40`

1. Leia PRODUCT.md, DESIGN.md e a seção "Interface" da spec envolvida.
2. Rode `npx impeccable detect` nos arquivos alterados (ou indicados). Anote cada achado.
3. Abra cada tela afetada com o MCP do Playwright em 360px e 1280px; capture o estado principal, o vazio e o de erro. Confira foco por teclado nos elementos interativos.
4. Avalie: hierarquia, uso dos tokens, tipografia, espaçamento, estados, textos, acessibilidade, responsividade e coerência com as outras telas.
5. Devolva os achados em P0 (quebra o uso ou a acessibilidade), P1 (parece errado ou genérico), P2 (polimento) e P3 (ideia), cada um com arquivo, o que ver e a correção.
6. Comece pelo veredito: Aprovada, Aprovada com ajustes ou Refazer. Corrija P0 e P1 se o usuário pedir; senão, liste-os como tarefas na spec.
