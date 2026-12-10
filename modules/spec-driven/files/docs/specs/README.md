# Specs

Cada feature nasce aqui antes de virar código. Uma pasta por spec: `NNN-slug/`.

| Arquivo | Quem escreve | Conteúdo |
| --- | --- | --- |
| `spec.md` | /spec, com você | O quê e por quê: problema, comportamento, critérios de aceite, fora de escopo |
| `plano.md` | /spec-plano | Como: abordagem, arquivos, dados, riscos, testes |
| `tarefas.md` | /spec-plano | Lista ordenada de tarefas pequenas, cada uma com a prova de pronto |
| `verificacao.md` | /spec-verificar | Critério por critério, com a evidência |

## Estados

`rascunho` → `aprovada` → `em-andamento` → `concluida`, ou `pausada`.
Só você move de rascunho para aprovada e aprova o plano (o autopilot pode aprovar planos que não trazem decisão estrutural nova).

## Formato das tarefas

```
- [ ] T01 — Criar tabela de lançamentos com RLS (CA-1) · prova: pnpm test lancamentos
- [x] T02 — ... · feito: resumo · evidência: comando
- [ ] T03 — ... ⏸ aguardando P-004
```

Os modelos ficam em `_modelo/`.
