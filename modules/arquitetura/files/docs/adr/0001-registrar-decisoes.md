# 0001. Registrar decisões de arquitetura em ADRs

- Status: Aceito
- Data: {{DATA}}

## Contexto
Este projeto é desenvolvido em boa parte por agentes de IA. Eles leem o código e veem o que foi feito, mas não por quê. Sem esse registro, decisões tomadas de propósito podem ser desfeitas como se fossem erros.

## Decisão
Toda decisão estrutural (tecnologia central, modelo de dados, padrão transversal, integração externa) é registrada como ADR em docs/adr/, a partir de docs/adr/0000-modelo.md. O índice docs/adr/README.md é importado no CLAUDE.md.

## Consequências
- Agentes e pessoas novas entendem o porquê antes de mudar algo.
- Cada decisão nova custa alguns minutos de escrita, feita com /adr.
- Um ADR aceito só muda por outro ADR que o substitui.
