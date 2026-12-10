#!/usr/bin/env bash
# forge · descobre o próximo passo do roadmap de specs.
# Imprime uma linha. Código de saída: 0 há trabalho · 1 nada a fazer · 3 só restam tarefas bloqueadas.
set -u
cd "${CLAUDE_PROJECT_DIR:-$(pwd)}" || exit 1

status_de() {
  grep -m1 -E '^- Status:' "$1/spec.md" 2>/dev/null | sed -E 's/^- Status:[[:space:]]*//; s/[[:space:]].*$//'
}

BLOQUEADAS=0
for d in docs/specs/[0-9]*/; do
  d="${d%/}"
  [ -f "$d/spec.md" ] || continue
  [ "$(status_de "$d")" = "em-andamento" ] || continue
  NOME=$(basename "$d")
  T="$d/tarefas.md"
  if [ ! -f "$T" ]; then
    echo "Planejar a spec $NOME com /spec-plano (em andamento, sem tarefas)"
    exit 0
  fi
  PROX=$(grep -E '^- \[ \]' "$T" | grep -v 'aguardando' | head -n1)
  if [ -n "$PROX" ]; then
    echo "Spec $NOME: ${PROX#- \[ \] }"
    exit 0
  fi
  B=$(grep -cE '^- \[ \].*aguardando' "$T")
  if [ "$B" -gt 0 ]; then
    BLOQUEADAS=$((BLOQUEADAS + B))
    continue
  fi
  echo "Verificar a spec $NOME com /spec-verificar (todas as tarefas marcadas)"
  exit 0
done

for d in docs/specs/[0-9]*/; do
  d="${d%/}"
  [ -f "$d/spec.md" ] || continue
  if [ "$(status_de "$d")" = "aprovada" ]; then
    echo "Planejar a spec $(basename "$d") com /spec-plano"
    exit 0
  fi
done

if [ "$BLOQUEADAS" -gt 0 ]; then
  echo "$BLOQUEADAS tarefa(s) aguardando respostas em docs/PERGUNTAS.md"
  exit 3
fi
echo "Nada a fazer: não há specs aprovadas pendentes"
exit 1
