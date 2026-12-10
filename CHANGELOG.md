# Changelog

## 0.2.3 — 2026-12-10
- autopilot.sh: a alternativa ao modo auto passa a ser `acceptEdits` (com `dontAsk` as edições seriam negadas).

## 0.2.2 — 2026-12-10
- O Claude passa a conhecer o forge: seção "Setup do projeto (forge)" no CLAUDE.md e permissão para rodar `forge list`, `forge doctor` e `npx forge`.
- Nova skill `/forge`: mostra o estado do setup, a fase do projeto e o próximo comando ou skill, separando o que é terminal do que é chat.
- Novo comando `forge update`: aplica novidades do forge num projeto já iniciado sem sobrescrever arquivos.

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
