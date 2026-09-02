# Dra. Rosimara Franco — página institucional

Landing page de agendamento por WhatsApp, agora com **Next.js nativo** como execução principal para Hostinger. HTML pré-renderizado, React 19 e TypeScript. A identidade visual e o conteúdo existentes foram preservados.

## Hostinger

**Next.js · Node 22.x · npm · `npm run build` · saída `.next` · início `npm start`.**

A versão atual não requer `Other`, `dist/standalone`, `.next/server.js` ou variáveis para escolher o build. Veja [HOSTINGER_DEPLOYMENT.md](HOSTINGER_DEPLOYMENT.md) para raiz do projeto, GitHub/ZIP e reimplantação.

```sh
npm ci
npm run build
npm test
npm run lint
npm run typecheck
npm start
```

O script de build executa o compilador do Next.js e valida seus manifests, aceitando saída padrão e standalone nativo ativado pela hospedagem. `npm start` escolhe a entrada correta pelo manifesto gerado. Veja [a correção do verificador](docs/HOSTINGER_BUILD_FIX.md). Os testes iniciam o servidor real com `npm start`. Node mínimo 22.13.0; build e servidor validados em 22.23.2 e 24.19.0. Para desenvolvimento: `npm run dev`.

## Arquivos principais

- `app/page.tsx`, `app/components/ui.tsx`, `app/globals.css`: página, componentes e estilos preservados.
- `public/site.js` e `public/favicon.svg`: interações/animações e favicon preservados.
- `config/site.json`: dados e confirmações editoriais centralizados.
- `lib/site.ts`: NAP, metadados e JSON-LD.
- `app/privacidade`, `app/termos`, `app/contato`: páginas institucionais reais.
- `app/robots.ts`, `app/sitemap.ts`: indexação por modo editorial.
- `next.config.ts`, `lib/http-policy.mjs`, `proxy.ts`: execução Next.js, segurança e canonical.
- `scripts/build-verified.sh`, `scripts/verify-next-output.mjs`: build padrão e verificação de `.next`.
- `tests`: testes HTTP, conteúdo, publicação, privacidade e redirecionamentos.
- [docs/HOSTINGER_MIGRATION_REPORT.md](docs/HOSTINGER_MIGRATION_REPORT.md): alterações, evidências e limites dos testes.
- [docs/HOSTINGER_VALIDATION.json](docs/HOSTINGER_VALIDATION.json): hashes e resultados da migração.
- [SEO_IMPLEMENTATION_REPORT.md](SEO_IMPLEMENTATION_REPORT.md): auditoria editorial, SEO e plano operacional.

## Publicação editorial e privacidade

A configuração permanece em revisão: `publication.mode: preview`, HTML/HTTP com `noindex` e sitemap sem URLs. Confira `CONTENT_AND_DATA_PENDING.md` antes de habilitar indexação. Acesso público à página e indexação são controles diferentes.

Após confirmar domínio HTTPS, registros, copy, atendimento particular e responsáveis, ajuste `config/site.json`, rode `npm run check:publication` e reconstrua o projeto. Canonical e sitemap usam apenas a origem confirmada. Redirecionamentos 301 aceitam somente os hosts cadastrados e não confiam em `X-Forwarded-Host`.

Não há formulário, banco, prontuário, login, upload, chatbot ou rastreador externo ativo. `clinic:analytics` é um evento local sem rede, limitado a evento, caminho permitido e contexto. Uma futura integração GA4/GTM exige consentimento, política e CSP revisados. Clique no WhatsApp não confirma agendamento.

## Medição e comparação

`node scripts/measure-build.mjs` mede bytes/gzip do HTML e dos ativos Next.js, sem simular Lighthouse ou Core Web Vitals. `node scripts/prepare-visual-qa.mjs` cria um harness temporário a partir do HTML de produção; remova `public/__qa` antes do build de entrega. Ele não substitui a validação da hidratação e da CSP no domínio real.

## Compatibilidade com a publicação anterior

O destino Cloudflare/Sites fica disponível somente pelos comandos explícitos `npm run build:sites` e `npm run dev:sites`. O Worker, a identidade Sites e os pacotes associados foram preservados para não interromper essa publicação. Não selecione esses comandos na Hostinger.

`build:hostinger` chama `npm run build`; `start:hostinger` chama `npm start`. São aliases de compatibilidade, sem outro formato de saída.
