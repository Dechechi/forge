## Design e interface
- O visual segue o design system do projeto: contexto do produto e do público em PRODUCT.md, sistema visual (tokens, tipografia, componentes) em DESIGN.md. Sem eles, rode /design-sistema antes da primeira tela.
- Use os tokens e componentes que já existem; cor, espaçamento ou fonte nova só com motivo registrado no DESIGN.md.
- Tela nova ou mudança visível: /design-tela para construir e /design-review antes de declarar pronta. O detector do Impeccable (`npx impeccable detect <arquivos>`) precisa passar sem achados P0 ou P1.
- Toda tela tem os estados vazio, carregando, erro e sucesso, funciona em 360px de largura e é usável só com teclado.
- Specs com interface trazem a seção "Interface" (telas, estados, textos); os textos da UI seguem o tom definido no PRODUCT.md.
