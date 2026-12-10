---
name: adr
description: Registra uma decisão de arquitetura como ADR em docs/adr/. Use quando uma decisão estrutural for tomada na conversa ou quando o usuário pedir para documentar uma decisão.
argument-hint: [título da decisão]
---

# Registrar um ADR

Título sugerido: $ARGUMENTS

1. Leia docs/adr/README.md e descubra o próximo número livre (quatro dígitos).
2. Copie docs/adr/0000-modelo.md para `docs/adr/NNNN-slug.md`.
3. Preencha com o que foi realmente discutido: contexto com fatos e números, as opções de verdade consideradas, a decisão e as consequências. Não invente alternativas.
4. Status `Proposto`, a menos que o usuário diga que está aceito.
5. Se substitui um ADR anterior, marque o antigo como `Substituído por NNNN` e cite-o no novo.
6. Atualize a tabela de docs/adr/README.md.
7. Mostre o ADR e peça aprovação antes de commitar.
