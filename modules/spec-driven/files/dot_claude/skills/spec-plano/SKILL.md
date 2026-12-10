---
name: spec-plano
description: Gera o plano técnico e a lista de tarefas de uma spec aprovada. Use depois que uma spec for aprovada ou quando o usuário pedir para planejar a implementação de uma feature.
argument-hint: [número da spec]
---

# Plano e tarefas

Spec: $ARGUMENTS (se vazio, a primeira com status `aprovada` sem plano.md).

1. Leia a spec. Se estiver em `rascunho`, não planeje: peça a aprovação primeiro.
2. Leia CLAUDE.md, docs/ARQUITETURA.md e o índice docs/adr/README.md. Use o subagente Explore para mapear o código que será afetado.
3. Peça ao subagente arquiteto para avaliar a abordagem contra os ADRs aceitos. Se surgir uma decisão estrutural nova (dependência central, modelo de dados, padrão transversal), registre um ADR com status Proposto usando /adr e pergunte ao usuário antes de seguir.
4. Escreva `plano.md` a partir de docs/specs/_modelo/plano.md: abordagem e alternativas descartadas, arquivos afetados, modelo de dados, riscos, estratégia de testes.
5. Escreva `tarefas.md`: tarefas pequenas (um commit cada), em ordem de dependência. Cada linha:
   `- [ ] T01 — o que fazer (CA-n) · prova: comando ou teste que falha antes e passa depois`
   A primeira tarefa costuma ser o esqueleto testável; a última, a verificação ponta a ponta.
6. Mostre o plano resumido e a lista de tarefas e peça aprovação. Aprovado: status da spec `em-andamento` e atualize o ROADMAP.
