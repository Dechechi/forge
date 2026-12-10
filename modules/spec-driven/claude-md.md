## Spec-driven development
- Nenhum código de produção sem spec aprovada em docs/specs/. Exceções: typo, ajuste de uma linha ou correção urgente; registre no commit.
- Fluxo: /spec → /spec-plano → /spec-implementar (uma tarefa por vez, com TDD) → /spec-verificar.
- Estados da spec: rascunho → aprovada → em-andamento → concluida (ou pausada). Ordem das próximas specs em docs/ROADMAP.md.
- O requisito mudou no meio? Atualize a spec primeiro e peça aprovação antes de mudar o código.
- Critério de aceite só conta como cumprido com evidência: teste ou comando rodado, com a saída.
