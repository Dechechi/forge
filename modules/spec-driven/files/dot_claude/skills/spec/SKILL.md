---
name: spec
description: Cria uma spec de feature a partir de uma entrevista de descoberta. Use quando o usuário quiser construir algo novo, descrever uma funcionalidade, pedir uma spec ou disser "quero que o app faça X".
argument-hint: [ideia da feature]
---

# Nova spec

Objetivo: transformar a ideia em `docs/specs/NNN-slug/spec.md` aprovada pelo usuário. Nesta etapa não se escreve código.

Ideia inicial: $ARGUMENTS

1. Leia docs/produto/VISAO.md (se existir), docs/ROADMAP.md e as specs existentes, para não duplicar nem contradizer.
2. Entreviste o usuário com a ferramenta AskUserQuestion, em rodadas de até 4 perguntas. Cubra:
   - problema e quem sofre com ele;
   - comportamento esperado no caminho feliz;
   - casos de borda, erros e permissões;
   - o que fica de fora agora;
   - dados envolvidos e integrações;
   - como saberemos que está pronto.
   Ofereça opções concretas e diga qual recomenda. Pare quando as respostas não mudarem mais a spec.
3. Se a feature mexe com preço, plano, público ou posicionamento, consulte o subagente estrategista-negocio. Se mexe com estrutura, dados ou integrações novas, consulte o arquiteto. Traga só as conclusões.
4. Descubra o próximo número livre em docs/specs/ (001, 002...) e crie `docs/specs/NNN-slug/spec.md` a partir de `docs/specs/_modelo/spec.md`.
5. Critérios de aceite no formato Dado / Quando / Então, numerados, cada um verificável por teste ou comando. Inclua pelo menos um critério de erro.
6. Status `rascunho`. Acrescente a spec ao docs/ROADMAP.md na posição que fizer sentido.
7. Mostre um resumo de dez linhas e pergunte se o usuário aprova. Aprovada: status `aprovada` e sugira `/spec-plano NNN`.
