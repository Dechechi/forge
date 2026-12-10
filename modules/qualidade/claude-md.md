## Portão de qualidade
- Todo arquivo editado é formatado automaticamente (hook PostToolUse).
- O turno só termina com typecheck e lint verdes quando há código alterado (hook Stop). Para desligar numa emergência: `touch .claude/forge/portao.desligado`.
- Mudança de interface: confira no navegador com o MCP do Playwright antes de declarar pronta.
