---
name: commit
description: Cria um commit no padrão Conventional Commits com as mudanças atuais. Use quando o usuário pedir para commitar ou ao terminar uma tarefa.
argument-hint: [escopo ou observação opcional]
allowed-tools: Bash(git status *) Bash(git diff *) Bash(git add *) Bash(git commit *) Bash(git log *)
---

## Contexto
- Status: !`git status --short`
- Diff preparado e não preparado: !`git diff HEAD --stat`
- Últimos commits: !`git log --oneline -5`

## Tarefa
1. Se houver mudanças de assuntos diferentes, separe em mais de um commit.
2. Tipo: feat, fix, refactor, test, docs, chore, perf ou build. Escopo opcional: $ARGUMENTS.
3. Título em português, imperativo, até 72 caracteres. Se a mudança vem de uma spec, cite-a: `feat(importacao): lê faturas do C6 (spec 003/T04)`.
4. Corpo curto quando o porquê não for óbvio, incluindo decisões tomadas sem perguntar.
5. Nunca inclua arquivos de segredo nem faça push.
