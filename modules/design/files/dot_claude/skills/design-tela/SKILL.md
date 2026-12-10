---
name: design-tela
description: Desenha e constrói uma tela ou fluxo de interface a partir da spec, do design system e de referências, com todos os estados e verificação visual. Use quando uma tarefa criar ou mudar uma tela, ou quando o usuário pedir uma interface nova.
argument-hint: [spec/tarefa ou descrição da tela]
---

# Nova tela

Alvo: $ARGUMENTS

1. **Contexto.** Leia a spec (seção "Interface" e critérios), PRODUCT.md e DESIGN.md. Liste as telas, a ação principal de cada uma e os dados que aparecem. Se faltar a seção Interface, escreva-a e peça aprovação.
2. **Forma.** Peça ao subagente designer-ux a estrutura da tela (com a skill Impeccable: `shape`): hierarquia, layout em 360px e 1280px, componentes existentes que serão reaproveitados, textos. Se houver referência citada no PRODUCT.md, diga o que se aproveita dela e o que não.
3. **Construção.** Implemente com os componentes e tokens do projeto. Primeiro o estado com dados reais de exemplo, depois vazio, carregando e erro.
4. **Verificação.** Rode `npx impeccable detect` nos arquivos da tela e corrija tudo que for P0 e P1. Abra a tela com o MCP do Playwright em 360px e 1280px e confira o resultado nas capturas.
5. **Acabamento.** Aplique `polish` do Impeccable (ou peça ao designer-ux) para alinhamento, ritmo de espaço e microtexto. Rode os testes e o typecheck.
6. **Entrega.** Mostre as capturas, o que foi decidido e o que ficou para depois. Atualize o DESIGN.md se surgiu componente ou padrão novo.
