#!/usr/bin/env bash
# forge · Stop
# Se há arquivos da linguagem alterados, roda typecheck e lint. Falhou: devolve o erro ao Claude
# (exit 2) e ele continua trabalhando. Desligue com: touch .claude/forge/portao.desligado
set -u
cat >/dev/null
RAIZ="${CLAUDE_PROJECT_DIR:-$(pwd)}"
cd "$RAIZ" || exit 0
[ -f .claude/forge/portao.desligado ] && exit 0
# shellcheck disable=SC1091
. .claude/forge/comandos.sh 2>/dev/null || exit 0
[ -n "${FORGE_EXT:-}" ] || exit 0
git rev-parse --is-inside-work-tree >/dev/null 2>&1 || exit 0

TEM=0
while IFS= read -r linha; do
  f="${linha:3}"
  f="${f##* -> }"
  e="${f##*.}"
  case " $FORGE_EXT " in *" $e "*) TEM=1; break ;; esac
done < <(git status --porcelain --untracked-files=all)
[ "$TEM" = 1 ] || exit 0

checar() {
  local nome="$1" cmd="$2" bin saida
  [ -n "$cmd" ] || return 0
  bin="${cmd%% *}"
  if ! command -v "$bin" >/dev/null 2>&1; then
    echo "forge: '$bin' não encontrado; pulei o $nome. Ajuste .claude/forge/comandos.sh." >&2
    return 0
  fi
  if ! saida=$(eval "$cmd" 2>&1); then
    printf 'Portão de qualidade (forge): o %s falhou. Corrija antes de encerrar o turno.\n\n%s\n' "$nome" "$(printf '%s' "$saida" | tail -n 40)" >&2
    exit 2
  fi
}

checar "typecheck" "${CMD_TYPECHECK:-}"
checar "lint" "${CMD_LINT:-}"
exit 0
