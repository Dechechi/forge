---
name: autopilot
description: Trabalha de forma contínua no roadmap de specs, planejando, implementando, verificando e commitando tarefa após tarefa, e registra dúvidas sem parar o fluxo. Use quando o usuário pedir para seguir sozinho, continuar o desenvolvimento por conta própria ou ativar o autopilot.
argument-hint: [continuo | uma-tarefa]
allowed-tools: Bash(.claude/forge/proximo.sh*) Bash(touch .claude/forge/*) Bash(rm -f .claude/forge/*) Bash(date *) Bash(git status *) Bash(git diff *) Bash(git add *) Bash(git commit *) Bash(git switch *) Bash(git branch *) Bash(git log *)
---

# Autopilot

Modo: $ARGUMENTS (vazio = continuo)

Estado agora:
!`.claude/forge/proximo.sh; true`

## Ao começar
1. Se a branch atual for main ou master, crie e troque para `autopilot/<data>`.
2. Modo continuo: rode `date '+%Y-%m-%d %H:%M' > .claude/forge/autopilot.ativo` e `rm -f .claude/forge/autopilot.iteracoes .claude/forge/autopilot.assinatura .claude/forge/autopilot.pausa`. Daqui em diante, cada vez que você terminar um turno o hook Stop devolve o próximo passo.
3. Modo uma-tarefa: não crie o arquivo de ativo; faça uma volta e encerre.

## Uma volta
1. Leia docs/PERGUNTAS.md. Pergunta respondida destrava uma tarefa `aguardando`? Aplique a resposta, mova a pergunta para "Respondidas" e retire a marca `aguardando` da tarefa.
2. Faça o próximo passo indicado acima (ou pelo hook):
   - tarefa de spec em andamento → /spec-implementar;
   - todas as tarefas marcadas → /spec-verificar;
   - spec aprovada sem plano → /spec-plano. Sem usuário presente, você pode aprovar o plano se ele não trouxer decisão estrutural nova; se trouxer, registre um ADR Proposto e uma pergunta, e siga para outra spec.
3. Termine a volta com tudo verde, a tarefa marcada em tarefas.md e um commit.

## Quando precisar do humano
- Sessão interativa com o usuário presente: pergunte com AskUserQuestion, com opções e a sua recomendação, e continue.
- Sem usuário (claude -p, ou ele saiu): acrescente em docs/PERGUNTAS.md, na seção Abertas,
  `- [ ] P-NNN (spec NNN/Txx): pergunta · Opções: A) ... B) ... · Recomendação: ...`,
  marque a tarefa como `- [ ] Txx ... ⏸ aguardando P-NNN` e siga com outra tarefa independente.
- Se tudo o que resta depende de respostas: `touch .claude/forge/autopilot.pausa` e encerre com o resumo das perguntas.

## Nunca
- push, merge, deploy ou qualquer comando que afete produção;
- mudar spec aprovada, ADR aceito ou dependência central sem perguntar;
- editar arquivos protegidos, apagar ou pular testes, desligar o portão de qualidade para passar.

## Ao encerrar
Rode `rm -f .claude/forge/autopilot.ativo` se ainda existir e devolva um resumo: tarefas concluídas com os commits, specs verificadas, perguntas abertas e o próximo passo recomendado.
