---
name: arquitetura
description: Revisão de arquitetura do sistema atual ou de uma proposta, com riscos priorizados e decisões pendentes. Use quando o usuário pedir uma revisão técnica, avaliação de estrutura ou "o que está errado na arquitetura".
argument-hint: [foco opcional: dados, segurança, custo, módulo X]
context: fork
agent: arquiteto
---

Faça uma revisão de arquitetura de {{PROJETO}}. Foco: $ARGUMENTS

1. Mapeie a estrutura real do código (pastas, módulos, dependências, pontos de entrada) e compare com docs/ARQUITETURA.md. Atualize o documento se estiver desatualizado.
2. Confira se o código respeita os ADRs aceitos.
3. Liste os riscos priorizados (alto, médio, baixo) em: acoplamento, modelo de dados, segurança, desempenho, custo, operação e testabilidade. Cada risco com evidência (arquivo ou trecho) e a correção sugerida.
4. Liste as decisões que estão implícitas no código e deveriam virar ADR.
5. Devolva: veredito em uma frase, os 5 riscos mais importantes e as ações recomendadas em ordem.
