---
name: spec-implementar
description: Implementa a próxima tarefa pendente de uma spec em andamento, com TDD, verificação e commit. Use quando o usuário pedir para implementar, continuar ou executar as tarefas de uma spec.
argument-hint: [número da spec] [id da tarefa]
---

# Implementar uma tarefa

Alvo: $ARGUMENTS (se vazio, a primeira `- [ ]` não bloqueada da spec `em-andamento` mais antiga).

Comandos do projeto:
!`cat .claude/forge/comandos.sh`

1. Releia os critérios de aceite que a tarefa cobre e o trecho do plano.md relacionado.
2. Escreva primeiro o teste que prova a tarefa. Rode e confirme que ele falha pelo motivo esperado.
3. Implemente o mínimo para passar. Siga CLAUDE.md, as rules e as convenções da linguagem; para trechos complexos, delegue ao subagente engenheiro da linguagem.
4. Rode CMD_TEST, CMD_TYPECHECK e CMD_LINT. Tudo precisa passar; guarde a saída como evidência.
5. Peça ao subagente revisor-codigo uma revisão do diff. Corrija tudo que for Crítico.
6. Marque a tarefa como `- [x]` e acrescente `· feito: <resumo> · evidência: <comando>`.
7. Faça o commit com /commit citando `spec NNN/Txx`.

Uma tarefa por vez. Se aparecer uma ambiguidade que muda comportamento ou dados, siga "Quando houver dúvida" do CLAUDE.md em vez de adivinhar. Se descobrir trabalho novo, adicione tarefas ao fim de tarefas.md em vez de inflar a atual.
