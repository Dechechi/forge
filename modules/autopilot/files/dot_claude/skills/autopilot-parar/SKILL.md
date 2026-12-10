---
name: autopilot-parar
description: Desliga o autopilot e resume o que foi feito. Use quando o usuário pedir para parar, pausar ou cancelar o autopilot.
disable-model-invocation: true
allowed-tools: Bash(rm -f .claude/forge/*) Bash(git log *)
---

1. Rode `rm -f .claude/forge/autopilot.ativo .claude/forge/autopilot.iteracoes .claude/forge/autopilot.assinatura`.
2. Resuma o que foi feito desde que o autopilot começou (commits, tarefas marcadas, perguntas abertas em docs/PERGUNTAS.md).
3. Diga qual seria o próximo passo.
