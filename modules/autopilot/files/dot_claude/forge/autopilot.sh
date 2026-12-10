#!/usr/bin/env bash
# forge · autopilot sem supervisão.
# Abre uma sessão nova do Claude por tarefa (contexto limpo a cada volta) até acabar o roadmap.
#
# Uso:   .claude/forge/autopilot.sh [voltas]
# Ajuste: FORGE_MODO=auto|acceptEdits   FORGE_TURNOS=80
# Se o modo auto não estiver disponível na sua conta, use FORGE_MODO=acceptEdits: edições passam,
# e comandos fora da lista allow do settings.json são negados (sem ninguém para aprovar).
# No Windows, rode pelo Git Bash.
set -uo pipefail
cd "$(git rev-parse --show-toplevel)" || exit 1

VOLTAS="${1:-10}"
MODO="${FORGE_MODO:-auto}"
TURNOS="${FORGE_TURNOS:-80}"
LOG=.claude/forge/autopilot.log

RAMO=$(git branch --show-current)
case "$RAMO" in
  main|master)
    RAMO="autopilot/$(date +%Y%m%d-%H%M)"
    git switch -c "$RAMO" || exit 1
    ;;
esac
INICIO=$(git rev-parse HEAD)
echo "Autopilot na branch $RAMO, até $VOLTAS voltas, modo $MODO." | tee -a "$LOG"

for i in $(seq 1 "$VOLTAS"); do
  if [ -f .claude/forge/autopilot.pausa ]; then
    echo "Pausado: responda docs/PERGUNTAS.md e apague .claude/forge/autopilot.pausa." | tee -a "$LOG"
    break
  fi
  PROX=$(.claude/forge/proximo.sh)
  COD=$?
  if [ "$COD" -ne 0 ]; then
    echo "Fim: $PROX" | tee -a "$LOG"
    break
  fi
  echo "== Volta $i/$VOLTAS · $PROX ==" | tee -a "$LOG"
  claude -p "/autopilot uma-tarefa" --permission-mode "$MODO" --max-turns "$TURNOS" 2>&1 | tee -a "$LOG" \
    || echo "A sessão terminou com erro; veja $LOG." | tee -a "$LOG"
done

echo ""
echo "Commits desta rodada:"
git log --oneline "$INICIO"..HEAD
echo "Revise com: git diff $INICIO..HEAD   ·   perguntas: docs/PERGUNTAS.md"
