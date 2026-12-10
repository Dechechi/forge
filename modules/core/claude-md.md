## Como trabalhamos
- Conversas, documentos e mensagens de commit em português; código e identificadores em inglês.
- Antes de dizer que algo está pronto, rode os comandos de verificação e mostre a saída como evidência.
- Commits pequenos no padrão Conventional Commits (use /commit). Nunca faça push, merge ou deploy sem pedir.
- Arquivos que não podem ser editados ficam listados em .claude/forge/protegidos.txt.
- Depois de mudanças relevantes, peça uma revisão ao subagente revisor-codigo.

## Quando houver dúvida
- Ambiguidade que muda comportamento, dados, custo ou arquitetura: pergunte com AskUserQuestion, oferecendo opções e a sua recomendação.
- Sem ninguém para responder (sessão sem supervisão): registre em docs/PERGUNTAS.md e siga com outra tarefa independente.
- Detalhe reversível e de baixo impacto: decida, siga em frente e registre a decisão na mensagem do commit.
