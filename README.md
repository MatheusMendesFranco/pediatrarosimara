# Dra. Rosimara Franco — página institucional

Landing page de agendamento por WhatsApp com HTML no servidor. A versão inicial é **privada para revisão**. Consulte `CONTENT_AND_DATA_PENDING.md` antes de divulgação.

## Stack

React 19, TypeScript, Vinext (rotas Next.js App Router), Vite 8 e Worker Cloudflare/Sites. Não havia projeto identificado; foi usado o starter suportado. Dependências e lockfile preservados. Sem banco, formulário, upload, prontuário, agenda interna ou chatbot.

## Arquivos principais

- `config/site.json`: dados, flags de confirmação e modo de publicação.
- `lib/site.ts`: metadados, NAP e JSON-LD.
- `app/page.tsx`, `app/components/ui.tsx`, `app/globals.css`: página e apresentação.
- `public/site.js`: menu, animações e eventos locais.
- `app/privacidade`, `app/termos`, `app/contato`: páginas reais.
- `app/robots.ts`, `app/sitemap.ts`: indexação por ambiente.
- `worker/index.ts`: segurança e redirecionamento de origens autorizadas.
- `tests`: contratos de HTML, dados, rotas, privacidade e publicação.
- `SEO_IMPLEMENTATION_REPORT.md`: auditoria, testes e plano operacional.

## Validar

Node >=22.13.0, Linux e npm. O script de instalação usa o lockfile e cache isolado.

```sh
npm run install:ci
npm run lint
npm run typecheck
npm run build
npm test
node scripts/measure-build.mjs
```

`npm test` testa o build existente: executar build antes depois de alterar código. O build também valida o estado editorial. Preservar `sites()` no Vite.

Para QA em Sites, usar o preview supervisionado. `scripts/prepare-visual-qa.mjs` cria um harness temporário com HTML de produção e CSS real em 320/390/768/1280px, sem hidratação do framework. Remover os arquivos gerados em `public/__qa` antes do build de entrega.

## Publicar

Destino validado: Cloudflare Workers via Sites. Versionar, gerar build e publicar o mesmo código. URL privada de revisão não é canonical definitiva.

Definir origem HTTPS sem barra final, query ou fragmento; confirmar CRM, copy, particular, responsável de dados e revisão legal; alterar `publication.mode` para `public`; validar; configurar DNS/TLS e hosts alternativos controlados; publicar; testar 200, 301, canonical, robots e sitemap por HTTP real. O redirecionamento não confia em X-Forwarded-Host.

Em revisão: acesso privado, HTML/HTTP noindex e sitemap vazio. `robots.txt` permite leitura do noindex. No modo público validado: canonical absoluta, indexação e sitemap de quatro URLs ativados juntos. Páginas legais têm canonical própria.

Netlify/Vercel exigem adaptação validada do adapter ou exportação estática. O artefato atual é Worker; não pressupor compatibilidade mudando apenas comandos.

## Analytics, segurança e manutenção

`clinic:analytics` é CustomEvent local, sem rede. A futura integração deve exigir consentimento revisado. Escolher GA4 direto ou GTM, nunca duplicar. Não enviar URLs completas, referrer, informações pessoais ou de saúde. Clique em WhatsApp é intenção, não consulta confirmada.

Sem segredos no frontend nem entrada clínica. CSP limita terceiros e iframes, mas permite scripts inline do framework; a limitação está no relatório. Novos formulários/mídia exigem revisão de CSP, consentimento, política e testes. Confirmar logs e retenção com a hospedagem real.

Rollback: selecionar versão anterior salva, manter acesso apropriado e verificar a página. Alterar domínio ou dados exige repetir validações de indexação e conteúdo.
