---
name: kickoff
description: Inicia um projeto do zero, com descoberta do produto, pesquisa de mercado, escolha da stack registrada em ADR e roadmap das primeiras specs. Use quando o usuário quiser começar um projeto novo.
disable-model-invocation: true
argument-hint: [ideia em uma frase]
---

# Kickoff de {{PROJETO}}

Ideia: $ARGUMENTS

1. **Descoberta.** Entreviste o usuário com AskUserQuestion, em rodadas de até 4 perguntas: o que é, para quem, qual problema, como ganha dinheiro, restrições (prazo, orçamento, quem mantém), referências que admira. Recomende opções quando ele hesitar.
2. **Mercado.** Rode /pesquisa-mercado. Mostre os 5 achados que mudam decisões e ajuste a ideia com o usuário.
3. **Visão.** Peça ao subagente produto que preencha docs/produto/VISAO.md. Revise com o usuário.
4. **Stack.** Se o usuário já escolheu, registre. Se não, peça ao arquiteto 2 ou 3 opções adequadas a este produto e ao perfil de quem vai manter (prós, contras, custo, maturidade) e uma recomendação. O usuário decide. Registre a decisão com /adr como ADR 0002 e marque como Aceito.
5. **Ferramentas.** Rode `npx forge lang <id>` (ou `forge lang <id>` se estiver instalado globalmente) com a linguagem escolhida: isso gera o engenheiro especialista, as rules e os comandos. Ajuste .claude/forge/comandos.sh se o projeto usar outros comandos.
6. **Esqueleto.** Com aprovação, crie a estrutura inicial do projeto (gerador oficial do framework, testes rodando, lint e typecheck verdes) e preencha docs/ARQUITETURA.md. Se o projeto tem interface e o módulo design está instalado, rode /design-sistema antes da primeira tela.
7. **Roadmap.** Quebre o MVP em 3 a 7 specs no docs/ROADMAP.md, cada uma com valor e dependências. Crie a primeira com /spec.
8. **Memória.** Atualize a seção "Notas do projeto" do CLAUDE.md com o essencial (máximo 15 linhas) e commite tudo.
