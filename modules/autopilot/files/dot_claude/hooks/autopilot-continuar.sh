#!/usr/bin/env bash
# forge · Stop
# Enquanto o autopilot estiver ativo, não deixa o turno terminar: devolve ao Claude o próximo passo do roadmap.
# Para por conta própria quando acaba o trabalho, quando só restam tarefas bloqueadas, quando há pausa,
# quando atinge FORGE_AUTOPILOT_MAX voltas (padrão 30) ou depois de 3 voltas sem progresso.
set -u
cat >/dev/null
RAIZ="${CLAUDE_PROJECT_DIR:-$(pwd)}"
cd "$RAIZ" || exit 0
F=.claude/forge
[ -f "$F/autopilot.ativo" ] || exit 0

encerrar() {
  rm -f "$F/autopilot.ativo" "$F/autopilot.iteracoes" "$F/autopilot.assinatura"
  jq -n --arg m "$1" '{systemMessage: $m}'
  exit 0
}

[ -f "$F/autopilot.pausa" ] && encerrar "Autopilot pausado: há perguntas esperando você em docs/PERGUNTAS.md. Responda e rode /autopilot de novo."

N=$(( $(cat "$F/autopilot.iteracoes" 2>/dev/null || echo 0) + 1 ))
echo "$N" > "$F/autopilot.iteracoes"
MAX="${FORGE_AUTOPILOT_MAX:-30}"
[ "$N" -gt "$MAX" ] && encerrar "Autopilot parou no limite de $MAX voltas. Rode /autopilot para continuar."

ASSINATURA=$(cat docs/specs/*/tarefas.md docs/specs/*/spec.md docs/PERGUNTAS.md 2>/dev/null | cksum | cut -d' ' -f1)
ANTERIOR=""; REPETIDAS=0
[ -f "$F/autopilot.assinatura" ] && read -r ANTERIOR REPETIDAS < "$F/autopilot.assinatura"
if [ "$ASSINATURA" = "$ANTERIOR" ]; then REPETIDAS=$((REPETIDAS + 1)); else REPETIDAS=0; fi
echo "$ASSINATURA $REPETIDAS" > "$F/autopilot.assinatura"
[ "$REPETIDAS" -ge 3 ] && encerrar "Autopilot parou: 3 voltas seguidas sem progresso nas tarefas. Veja o último resumo e docs/PERGUNTAS.md."

PROX=$("$F/proximo.sh")
case $? in
  0) ;;
  3) encerrar "Autopilot pausado: $PROX." ;;
  *) encerrar "Autopilot concluído: $PROX." ;;
esac

jq -n --arg r "Autopilot (volta $N de $MAX). Próximo passo: $PROX. Siga a skill autopilot: uma tarefa, testes e verificação, commit, atualize tarefas.md. Decisão que precisa do humano: registre em docs/PERGUNTAS.md, marque a tarefa como aguardando e siga com outra." \
  '{decision: "block", reason: $r}'
exit 0
