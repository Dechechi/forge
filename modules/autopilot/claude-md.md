## Autopilot
- `/autopilot` segue o roadmap sozinho: pega a próxima tarefa, implementa com TDD, verifica, commita e passa para a seguinte. `/autopilot-parar` interrompe.
- Sem supervisão (contexto limpo a cada tarefa): `.claude/forge/autopilot.sh 10` no terminal, numa branch própria.
- O autopilot nunca faz push, merge ou deploy, nunca muda spec aprovada ou ADR aceito sem perguntar, e nunca desliga testes ou o portão de qualidade.
