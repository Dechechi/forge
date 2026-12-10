---
name: spec-verificar
description: Verifica se uma spec está realmente pronta, critério por critério, com evidência, e fecha a spec. Use quando todas as tarefas estiverem marcadas ou o usuário perguntar se a feature está pronta.
argument-hint: [número da spec]
---

# Verificar uma spec

Spec: $ARGUMENTS

1. Para cada critério de aceite, rode o teste ou comando que o prova. Registre em `verificacao.md` uma tabela: critério, como foi verificado, resultado, trecho da saída.
2. Rode a suíte completa de testes (CMD_TEST em .claude/forge/comandos.sh).
3. Se a feature tem interface: com o módulo design instalado, rode /design-review e trate P0 e P1 como falha; senão, abra o app com o MCP do Playwright, percorra o fluxo principal e o de erro, e descreva o que viu.
4. Peça ao subagente qa-testes uma caça a casos de borda não cobertos.
5. Tudo verde: status `concluida` na spec e no ROADMAP. Algo falhou: crie tarefas novas em tarefas.md, mantenha `em-andamento` e explique o que faltou.
