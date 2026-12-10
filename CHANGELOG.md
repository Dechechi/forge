# Changelog

## 0.2.1 — 2026-12-10
- Windows: todos os hooks declaram `"shell": "bash"` (Git Bash no Windows, sh no macOS e Linux) e os scripts normalizam caminhos com barra invertida.
- `forge doctor` no Windows confere o Git Bash e sugere `winget install jqlang.jq`.

## 0.2.0 — 2026-12-09
- Módulo `design`: subagente `designer-ux`, skills `/design-review`, `/design-tela` e `/design-sistema`, rule de UI para tsx, jsx, vue, svelte, astro, css e html.
- Integração com o Impeccable: `forge plugins --instalar` roda a instalação da skill e liga os hooks de design; `forge doctor` confere a skill e o DESIGN.md.
- Specs ganham a seção "Interface"; `/spec-verificar` usa `/design-review` quando há tela; `/kickoff` cria o design system antes da primeira tela.
- Módulos podem declarar `instalar`: comandos de instalação mostrados e executados por `forge plugins`.

## 0.1.0 — 2026-12-09
- Primeira versão: módulos core, spec-driven, arquitetura, negocio, engenharia, qualidade, autopilot e kickoff; linguagens TypeScript, Python, Go e Rust.
