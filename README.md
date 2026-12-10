# forge

Monta o seu setup completo do Claude Code em qualquer projeto, com um comando:
agentes, skills, hooks, ADRs, fluxo spec-driven e modo autônomo.

```bash
npx github:Dechechi/forge init
```

## O que ele instala

| Módulo | O que entra no projeto |
| --- | --- |
| `core` | CLAUDE.md com bloco gerenciado, permissões (allow, ask, deny), hook que protege arquivos, `/commit`, subagente `revisor-codigo`, `docs/PERGUNTAS.md` |
| `spec-driven` | `/spec`, `/spec-plano`, `/spec-implementar`, `/spec-verificar`, subagentes `produto` e `qa-testes`, modelos em `docs/specs/_modelo/`, `docs/ROADMAP.md`, hook que mostra o estado do projeto no início de cada sessão |
| `arquitetura` | subagente `arquiteto`, `/adr`, `/arquitetura`, `docs/adr/` com índice e ADR 0001, `docs/ARQUITETURA.md` |
| `negocio` | subagente `estrategista-negocio`, `/pesquisa-mercado`, `/precificacao`, `docs/produto/VISAO.md`; recomenda o plugin oficial de product management |
| `engenharia` | subagente `engenheiro-<linguagem>` com as convenções da linguagem, rules por extensão, subagente `auditor-seguranca`; recomenda o plugin LSP da linguagem |
| `qualidade` | hook que formata cada arquivo editado, hook Stop que só deixa o turno terminar com typecheck e lint verdes, MCP do Playwright |
| `autopilot` | `/autopilot`, `/autopilot-parar`, hook Stop que mantém o Claude andando pelo roadmap, `.claude/forge/autopilot.sh` para rodar sem supervisão |
| `design` | subagente `designer-ux`, `/design-review`, `/design-tela`, `/design-sistema`, rules de UI; instala o Impeccable e liga os hooks de design dele |
| `kickoff` | `/kickoff`: descoberta, pesquisa de mercado, escolha de stack com ADR e roadmap inicial |

Linguagens prontas: TypeScript/Node, Python, Go e Rust (`languages/*.json`).

## Comandos

```bash
forge init                       # pergunta nome, linguagem e módulos
forge init -y --lang typescript --modulos completo
forge add negocio autopilot      # adiciona módulos depois
forge lang python                # define a linguagem (gera engenheiro, rules e comandos)
forge list                       # módulos e linguagens, com o que está instalado
forge plugins --instalar         # instala plugins e ferramentas recomendados (LSP, Impeccable...)
forge doctor                     # confere node, claude, jq, git, hooks e comandos
forge update                     # traz novidades do forge para um projeto já iniciado
```

Arquivos que já existem nunca são sobrescritos sem `--force`. O `.claude/settings.json` e o `.mcp.json` são mesclados: suas regras ficam, as do forge entram. No CLAUDE.md, o forge só mexe no bloco entre `<!-- forge:inicio -->` e `<!-- forge:fim -->`.

## Como publicar o seu

1. Crie um repositório (pode ser privado) e suba esta pasta.
2. Em qualquer projeto: `npx github:Dechechi/forge init`. Repositório privado funciona se o seu git tiver acesso.
3. Para desenvolver o próprio forge: `npm link` dentro da pasta e use `forge` em qualquer lugar.

## Como evoluir

- Novo módulo: crie `modules/<nome>/module.json` (descricao, ordem, requer, plugins, gitignore) e, se precisar, `files/` (copiados para o projeto; `dot_claude` vira `.claude`), `settings.json`, `mcp.json` e `claude-md.md`.
- Nova linguagem: copie `languages/typescript.json` e ajuste comandos, convenções, globs e o plugin LSP.
- Variáveis nos modelos: `{{PROJETO}}`, `{{LINGUAGEM}}`, `{{LANG_ID}}`, `{{CMD_TEST}}`, `{{CMD_LINT}}`, `{{CMD_TYPECHECK}}`, `{{CMD_FORMAT}}`, `{{CONVENCOES}}`, `{{GLOBS}}`, `{{DATA}}`.
- Arquivo com `{{LANG_ID}}` no nome só é criado quando a linguagem está definida.

Requer Node 18.17+, git e jq.
