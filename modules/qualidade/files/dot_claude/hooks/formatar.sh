#!/usr/bin/env bash
# forge · PostToolUse (Edit|Write|MultiEdit)
# Formata o arquivo recém-editado com o formatador da linguagem. Nunca bloqueia.
set -u
RAIZ="${CLAUDE_PROJECT_DIR:-$(pwd)}"
# shellcheck disable=SC1091
. "$RAIZ/.claude/forge/comandos.sh" 2>/dev/null || exit 0
[ -n "${CMD_FORMAT:-}" ] || exit 0

ARQ=$(jq -r '.tool_input.file_path // empty' 2>/dev/null)
ARQ="${ARQ//\\//}"
[ -n "$ARQ" ] && [ -f "$ARQ" ] || exit 0

EXT="${ARQ##*.}"
case " ${FORGE_EXT:-} " in
  *" $EXT "*) ;;
  *) exit 0 ;;
esac

BIN="${CMD_FORMAT%% *}"
command -v "$BIN" >/dev/null 2>&1 || exit 0
cd "$RAIZ" && eval "$CMD_FORMAT \"\$ARQ\"" >/dev/null 2>&1
exit 0
