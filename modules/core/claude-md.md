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

## Setup do projeto (forge)
- Este projeto foi montado com o forge, um CLI de terminal. Comandos forge rodam no terminal (ou aqui com `!`, como `!forge doctor`); skills como /kickoff e /spec são digitadas direto no chat, sem "forge" na frente.
- Terminal: `forge list` (módulos e linguagem), `forge doctor` (confere dependências e hooks), `forge add <módulo>`, `forge lang <typescript|python|go|rust>`, `forge update` (aplica novidades do forge sem sobrescrever arquivos), `forge plugins --instalar`.
- Chat: `/forge` mostra o estado do setup e o próximo passo. Quando o usuário não souber o que fazer, sugira o próximo comando ou skill com base na fase do projeto.
