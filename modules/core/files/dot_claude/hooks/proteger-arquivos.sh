#!/usr/bin/env bash
# forge · PreToolUse (Edit|Write|MultiEdit)
# Bloqueia edições em arquivos que casam com os padrões de .claude/forge/protegidos.txt.
set -u

ENTRADA=$(cat)
ARQ=$(printf '%s' "$ENTRADA" | jq -r '.tool_input.file_path // .tool_input.path // empty' 2>/dev/null) || {
  echo "forge: não consegui ler a entrada do hook. O jq está instalado?" >&2
  exit 2
}
[ -z "$ARQ" ] && exit 0

RAIZ="${CLAUDE_PROJECT_DIR:-$(pwd)}"
# No Windows os caminhos chegam com barra invertida: normaliza para comparar
ARQ="${ARQ//\\//}"
RAIZ="${RAIZ//\\//}"
LISTA="$(cd "$(dirname "$0")/.." && pwd)/forge/protegidos.txt"
[ -f "$LISTA" ] || exit 0
REL="${ARQ#"$RAIZ"/}"

while IFS= read -r padrao || [ -n "$padrao" ]; do
  padrao="${padrao%%#*}"
  padrao="$(printf '%s' "$padrao" | sed 's/[[:space:]]*$//')"
  [ -z "$padrao" ] && continue
  # shellcheck disable=SC2053
  if [[ "$REL" == $padrao ]]; then
    echo "Bloqueado pelo forge: '$REL' casa com o padrão '$padrao' de .claude/forge/protegidos.txt. Se a mudança for mesmo necessária, explique o motivo ao usuário e peça que ele edite o arquivo ou ajuste a lista." >&2
    exit 2
  fi
done < "$LISTA"
exit 0
