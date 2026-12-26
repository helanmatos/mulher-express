# Mulher Express: site

Site do salão Mulher Express, em Ipanema. Next.js, sem banco de dados.

- Endereço provisório: https://helanmatos.github.io/mulher-express/ (fora das buscas até o domínio oficial apontar para cá)
- Serviços e preços: `dados/catalogo.ts`. O site, os testes e o catálogo do WhatsApp usam esse arquivo.
- Dados do salão: `dados/negocio.ts`. Mensagens do WhatsApp: `dados/mensagem.ts`.

## Comandos

- `npm run dev`: abre em http://localhost:3210
- `npm test` e `npm run typecheck`: verificações
- `npm run build:pages`: gera a versão estática do GitHub Pages em `out/`
- `npm run build`: versão para o domínio próprio, com os redirecionamentos do site antigo

Cada push na `main` publica o site automaticamente.
