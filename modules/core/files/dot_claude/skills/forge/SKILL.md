---
name: forge
description: Mostra o estado do setup do projeto (forge) e sugere o próximo comando de terminal ou skill do chat. Use quando o usuário perguntar o que fazer agora, quais comandos existem, como continuar, ou pedir ajuda com o forge.
allowed-tools: Bash(forge *) Bash(npx forge *) Bash(ls *) Bash(git status *)
---

# Setup do projeto (forge)

Manifesto do forge neste projeto:
!`cat .claude/forge/manifest.json`

1. Rode `forge doctor` (se o comando não existir, `npx --no-install forge doctor`) e resuma o que falhou com a correção de cada item.
2. Descubra a fase do projeto olhando os arquivos:
   - sem docs/produto/VISAO.md preenchida ou com linguagem "a-definir" → recomende **/kickoff**;
   - módulo design instalado e sem DESIGN.md → **/design-sistema**;
   - nenhuma spec em docs/specs/ → **/spec <ideia>**;
   - spec em rascunho → revisar e aprovar a spec;
   - spec aprovada sem plano → **/spec-plano NNN**;
   - tarefas pendentes → **/spec-implementar** (uma por vez) ou **/autopilot** (contínuo);
   - todas as tarefas marcadas → **/spec-verificar NNN**;
   - perguntas abertas em docs/PERGUNTAS.md → peça as respostas.
3. Responda em três blocos curtos:
   - **Estado**: módulos, linguagem e fase atual.
   - **Próximo passo**: uma recomendação principal, com o comando exato.
   - **Onde digitar**: deixe claro o que é skill do chat (começa com /, digitada aqui) e o que é comando de terminal (forge ..., digitado no cmd ou aqui com ! na frente, como `!forge doctor`).
4. Se o usuário pedir, rode você mesmo os comandos forge de terminal que forem seguros (list, doctor, plugins, add, lang, update) e mostre o resultado.
