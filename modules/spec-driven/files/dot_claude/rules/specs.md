---
paths:
  - "docs/specs/**"
  - "docs/ROADMAP.md"
---

# Regras para specs
- Critérios de aceite no formato Dado / Quando / Então, numerados CA-1, CA-2... Cada um verificável por um teste ou comando.
- Spec descreve o quê e o porquê, nunca a implementação. Detalhe técnico vai em plano.md.
- Não mude spec com status aprovada, em-andamento ou concluida sem pedir aprovação; registre a mudança numa seção "Histórico" no fim.
- Tarefas cabem em um commit, citam os critérios que cobrem e dizem como provar que estão prontas.
- Mantenha docs/ROADMAP.md coerente com os status das specs.
