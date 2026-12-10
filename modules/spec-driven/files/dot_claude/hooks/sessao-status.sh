#!/usr/bin/env bash
# forge · SessionStart
# Injeta no contexto um retrato curto do projeto: branch, specs ativas, próxima tarefa e perguntas abertas.
set -u
RAIZ="${CLAUDE_PROJECT_DIR:-$(pwd)}"
cd "$RAIZ" || exit 0

echo "## Estado do projeto (forge)"
RAMO=$(git branch --show-current 2>/dev/null)
[ -n "$RAMO" ] && echo "- Branch: $RAMO"
[ -f .claude/forge/autopilot.ativo ] && echo "- Autopilot ATIVO desde $(cat .claude/forge/autopilot.ativo)"

ATIVAS=0
for d in docs/specs/[0-9]*/; do
  [ -f "$d/spec.md" ] || continue
  STATUS=$(grep -m1 -E '^- Status:' "$d/spec.md" | sed -E 's/^- Status:[[:space:]]*//; s/[[:space:]].*$//')
  case "$STATUS" in
    concluida|pausada) continue ;;
  esac
  ATIVAS=$((ATIVAS + 1))
  NOME=$(basename "$d")
  LINHA="- Spec $NOME: $STATUS"
  if [ -f "$d/tarefas.md" ]; then
    FEITAS=$(grep -c -E '^- \[x\]' "$d/tarefas.md")
    TOTAL=$(grep -c -E '^- \[[ x]\]' "$d/tarefas.md")
    PROX=$(grep -m1 -E '^- \[ \]' "$d/tarefas.md" | grep -v 'aguardando' | sed -E 's/^- \[ \][[:space:]]*//' | cut -c1-110)
    LINHA="$LINHA · tarefas $FEITAS/$TOTAL"
    [ -n "$PROX" ] && LINHA="$LINHA · próxima: $PROX"
  fi
  echo "$LINHA"
done
[ "$ATIVAS" -eq 0 ] && echo "- Nenhuma spec ativa. Comece com /spec <ideia> ou veja docs/ROADMAP.md."

if [ -f docs/PERGUNTAS.md ]; then
  ABERTAS=$(grep -c -E '^- \[ \] P-' docs/PERGUNTAS.md)
  [ "$ABERTAS" -gt 0 ] && echo "- $ABERTAS pergunta(s) aguardando o humano em docs/PERGUNTAS.md"
fi
exit 0
