> **Correção posterior:** o verificador desta primeira migração rejeitava standalone nativo, mesmo quando o Next.js concluía o build. O modo passou a ser aceito, empacotado e iniciado corretamente. Evidências em [HOSTINGER_BUILD_FIX.md](HOSTINGER_BUILD_FIX.md). Os resultados abaixo documentam a migração inicial.

# Migração para Next.js nativo — Hostinger

Data: 2 de setembro de 2026. Fonte auditada: `main`, commit GitHub `2ef176c8d89300089555ce0137170a02f8c764ca`, árvore `3c5e6c1f9f81cd18f6204712fa0570a7b9146c3c`. A árvore local foi comparada com a do GitHub antes das alterações; não havia mudanças locais de terceiros.

## Resultado

`npm run build` executa Next.js 16.2.6 e gera `.next` nativa. `npm start` executa `next start`. O caminho padrão corresponde ao preset **Next.js / Node 22.x / npm / .next** do hPanel informado pelo proprietário.

O inventário incluiu os 117 arquivos versionados. Foram revisadas as rotas, layout, CSS, interações, favicon, dados, metadados, publicação, segurança, testes, build e dependências. Os componentes auxiliares e integrações opcionais do starter não são usados pelas páginas e foram preservados. Nenhuma troca de dependências ou alteração do lockfile foi necessária: Next.js já estava instalado.

## Auditoria e correções

| Problema | Evidência | Impacto | Correção | Arquivo |
| --- | --- | --- | --- | --- |
| Build padrão incompatível com o preset Next.js | `npm run build` chamava o binário Vinext | P0: o painel não recebia o build esperado | Chamar Next.js e validar manifests verdadeiros | `scripts/build-verified.sh`, `scripts/verify-next-output.mjs` |
| Correção anterior condicionada a variável | Cópia para `.next` dependia de `DEPLOY_TARGET=hostinger` | P0: o comando selecionado pelo usuário não ativava a cópia | Remover cópia e seleção condicional do caminho principal | `package.json`, `next.config.ts` |
| Diretório renomeado não era Next.js | `.next` continha pacote Vinext standalone | P0: estrutura diferente da esperada pelo framework | `.next/BUILD_ID`, manifests, páginas e ativos gerados pelo Next.js | `next.config.ts` |
| Segurança estava no Worker | Cabeçalhos e canonical dependiam do handler Vinext | P1: perder controles ao migrar runtime | Headers nativos e proxy Next.js com allowlist | `lib/http-policy.mjs`, `proxy.ts` |
| Testes importavam o Worker | Sem uso de `npm start` | P1: não validavam a execução selecionada no hPanel | Testar o servidor Next.js por HTTP | `tests/helpers`, `tests/hostinger`, `tests/rendered-html.test.mjs` |
| Instruções de deploy divergentes | Alternância entre Other, `.next` e standalone | P1: repetir configuração incompatível | Documentação única para Next.js padrão | `README.md`, `HOSTINGER_DEPLOYMENT.md` |

## Preservação da experiência

Os 15 arquivos em `app`, `public`, `config/site.json` e `lib/site.ts` permanecem byte a byte iguais, incluindo CSS, animações, favicon e dados. Os hashes estão em `HOSTINGER_VALIDATION.json`.

Foi comparado o HTML de produção anterior com o HTML pré-renderizado pelo Next.js. O texto do corpo e a sequência completa de destinos de links são iguais nas quatro páginas: home (27 links), contato (19), privacidade (16) e termos (17). As contagens incluem navegação, telefone e CTAs.

Preservados: “Pediatra em Alcântara com experiência, carinho e atenção.”; “Suas dúvidas também importam.” com espaço; substituições de Studio por Consultório; menu mobile e Escape; movimento reduzido; links de WhatsApp, telefone e localização; metadados; JSON-LD e controles editoriais. Nenhuma informação profissional foi adicionada ou confirmada pela migração.

## Validação executada

| Verificação | Resultado |
| --- | --- |
| `npm run build`, Node 24.19.0 | Passou; Next.js nativo, páginas pré-renderizadas |
| `npm run build`, Node 22.23.2 | Passou com o mesmo comando configurado no hPanel |
| `npm test`, Node 22 e 24 | 12 testes passaram em cada versão |
| `npm start` | Servidor iniciado pelos testes em porta fornecida por `PORT` |
| Rotas e ativos | Home, contato, privacidade, termos, robots, sitemap, CSS, JS e favicon: HTTP 200 |
| Arquivos internos e URL inexistente | HTTP 404 |
| Segurança | CSP, nosniff, HSTS, noindex atual e ausência de X-Powered-By verificados |
| Cache e compressão | Ativos Next.js com cache imutável; HTML gzip |
| Dados e conversões | NAP/JSON-LD preservados; eventos sem PII; sem falso envio confirmado |
| Canonical | Testes da política de 301, allowlist e prevenção de loop atrás de proxy |
| Lint e TypeScript | Passaram |
| Build opcional Sites | Passou; destino anterior preservado em comando separado |
| Preservação visual no código | 15 arquivos idênticos; texto e links iguais em quatro páginas |

A inspeção de referência no navegador mediu larguras 320, 390, 768 e 1280px sem overflow; a frase corrigida estava separada corretamente. **A inspeção visual após a migração não foi concluída**: o ambiente restrito da prévia falhou ao compilar a configuração Next.js; a revisão automática bloqueou a abertura seguinte do navegador. Não foi usado outro navegador ou caminho para contornar o bloqueio. A hidratação sob CSP e o resultado visual final no domínio Hostinger permanecem como validações de publicação.

HTML gzip: 11.909 bytes na medição anterior e 11.912 bytes na medição Next.js desta migração. O script próprio continua com 2.932 bytes (1.150 gzip). Essas são medições locais de tamanho, não notas Lighthouse nem dados de usuários reais. PageSpeed, Lighthouse, INP/LCP/CLS de campo, TLS e o deploy real Hostinger não foram medidos nesta sessão.

## Publicação

Usar a revisão nova da branch `main`. Para ZIP, baixar novamente o código; ZIPs enviados anteriormente não recebem commits. O log desta implementação termina com `HOSTINGER_READY: native Next.js in .next/ — start with npm start`.

O painel Hostinger não foi acessado. O envio ao GitHub não equivale à confirmação de deploy na Hostinger. O modo editorial continua em revisão, com `noindex`, até resolver `CONTENT_AND_DATA_PENDING.md`.

Referências: [deploy Node.js do Next.js](https://nextjs.org/docs/app/guides/self-hosting), [proxy Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/proxy), [configuração de build Hostinger](https://docs.hostinger.com/node.js/build-settings).
