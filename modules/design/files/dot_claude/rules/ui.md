---
paths:
  - "**/*.tsx"
  - "**/*.jsx"
  - "**/*.vue"
  - "**/*.svelte"
  - "**/*.astro"
  - "**/*.css"
  - "**/*.scss"
  - "**/*.html"
---

# Regras de interface
- Cores, espaçamentos, raios e fontes vêm dos tokens do DESIGN.md; nada de valor solto (hex, px mágico) sem justificativa.
- Reaproveite os componentes existentes antes de criar um novo; componente novo entra no DESIGN.md.
- Todo campo de formulário tem rótulo visível ligado ao input; placeholder não substitui rótulo.
- Elementos interativos com foco visível, alvo de pelo menos 44px e nome acessível.
- Imagens com texto alternativo; ícones decorativos com aria-hidden.
- Telas com estados vazio, carregando, erro e sucesso.
- Layout sem rolagem lateral em 360px.
- Depois de editar UI, rode `npx impeccable detect` nos arquivos alterados.
