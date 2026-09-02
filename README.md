# Dra. Rosimara Franco — página institucional

Landing page de agendamento por WhatsApp com HTML no servidor. A configuração editorial permanece em revisão (`noindex`), embora a instância Sites tenha acesso público. Consulte `CONTENT_AND_DATA_PENDING.md` para as confirmações pendentes.

**Deploy na Hostinger:** siga [HOSTINGER_DEPLOYMENT.md](HOSTINGER_DEPLOYMENT.md). Use o script `build:hostinger`, saída `.next` e entrada `.next/server.js` no hPanel. O build também preserva o pacote original em `dist/standalone`.

## Stack

React 19, TypeScript, Vinext (rotas Next.js App Router) e Vite 8. Dois destinos: Node.js standalone para Hostinger e Worker para Cloudflare/Sites. Dependências e lockfile preservados. Sem banco, formulário, upload, prontuário, agenda interna ou chatbot.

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

Para validar o destino Hostinger:

```sh
npm run build:hostinger
npm test
npm run test:hostinger
npm run start:hostinger
```

Os testes da Hostinger copiam cada pacote (`.next` e `dist/standalone`) para uma pasta temporária fora do repositório, iniciam o servidor e verificam páginas, arquivos estáticos, compressão, cabeçalhos e bloqueio de arquivos internos. Não dependem do `node_modules` do projeto.

Para QA em Sites, usar o preview supervisionado. `scripts/prepare-visual-qa.mjs` cria um harness temporário com HTML de produção e CSS real em 320/390/768/1280px, sem hidratação do framework. Remover os arquivos gerados em `public/__qa` antes do build de entrega.

## Publicar

Versionar, gerar o build do destino e publicar o mesmo código. `npm run build` preserva o destino Cloudflare/Sites; `npm run build:hostinger` gera o pacote autossuficiente Node.js. A URL temporária de hospedagem não é a canonical definitiva.

Definir origem HTTPS sem barra final, query ou fragmento; confirmar CRM, copy, particular, responsável de dados e revisão legal; alterar `publication.mode` para `public`; validar; configurar DNS/TLS e hosts alternativos controlados; publicar; testar 200, 301, canonical, robots e sitemap por HTTP real. O redirecionamento não confia em X-Forwarded-Host.

Em revisão: HTML/HTTP noindex e sitemap vazio. O controle de acesso é definido separadamente na hospedagem. `robots.txt` permite leitura do noindex. No modo público validado: canonical absoluta, indexação e sitemap de quatro URLs ativados juntos. Páginas legais têm canonical própria.

Netlify/Vercel exigem adaptação validada do adapter ou exportação estática. O pacote Node.js da Hostinger requer execução de servidor; não deve ser publicado como uma pasta de arquivos estáticos.

## Analytics, segurança e manutenção

`clinic:analytics` é CustomEvent local, sem rede. A futura integração deve exigir consentimento revisado. Escolher GA4 direto ou GTM, nunca duplicar. Não enviar URLs completas, referrer, informações pessoais ou de saúde. Clique em WhatsApp é intenção, não consulta confirmada.

Sem segredos no frontend nem entrada clínica. CSP limita terceiros e iframes, mas permite scripts inline do framework; a limitação está no relatório. Novos formulários/mídia exigem revisão de CSP, consentimento, política e testes. Confirmar logs e retenção com a hospedagem real.

Rollback: selecionar versão anterior salva, manter acesso apropriado e verificar a página. Alterar domínio ou dados exige repetir validações de indexação e conteúdo.
