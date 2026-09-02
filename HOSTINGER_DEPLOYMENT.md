# Hostinger — Next.js nativo

Esta versão usa Next.js de verdade no comando padrão. `npm run build` gera `.next/` com `BUILD_ID`, manifests, páginas HTML, CSS e JavaScript próprios do Next.js. `npm start` executa `next start`. A configuração não depende de `DEPLOY_TARGET`, Vinext ou de copiar/renomear outra pasta para `.next`.

## Campos do painel

| Campo | Valor |
| --- | --- |
| Framework | **Next.js** |
| Node.js | **22.x**; validado com 22.23.2 (24.19.0 também validado) |
| Gerenciador | **npm** |
| Comando de construção | **npm run build** |
| Build script, se pedir somente o nome | **build** |
| Diretório de saída | **.next** |
| Comando de início, se o painel exibir esse campo | **npm start** |
| Branch no GitHub | **main** |

No preset Next.js, use a inicialização do próprio framework. Remova qualquer entrada personalizada antiga como `.next/server.js` ou `dist/standalone/server.js`: esses arquivos pertenciam à adaptação anterior.

**Diretório raiz:** a pasta que contém `package.json`. Na conexão direta com este repositório GitHub, use `/` ou deixe vazio. No ZIP baixado pelo GitHub, use `pediatrarosimara-main` se o painel mostrar essa pasta envolvendo os arquivos. Não duplique o nome da pasta.

## Atualizar a versão implantada

- **GitHub conectado:** selecione `main`, sincronize a revisão mais recente e use **Salvar e reimplantar / Save and redeploy**.
- **ZIP enviado:** baixe um ZIP novo do repositório e substitua o envio anterior. O GitHub não atualiza um arquivo ZIP já enviado ao painel.
- O log novo deve identificar **Next.js 16.2.6** e terminar com `HOSTINGER_READY: native Next.js in .next/ — start with npm start`.
- Se o log ainda mostrar `vinext build` ou `Generated standalone output in dist/standalone/`, o painel está compilando uma revisão anterior ou um comando diferente de `npm run build` desta versão.

## Instalação e ambiente

A Hostinger deve instalar com o `package-lock.json` existente. Inclua as dependências de desenvolvimento durante o build; caso a instalação as omita por causa de `NODE_ENV=production`, configure `NPM_CONFIG_INCLUDE=dev` para essa fase. A execução usa `NODE_ENV=production` e respeita `PORT` fornecida pela hospedagem. `npm start` escuta em `0.0.0.0`.

Não é necessário configurar `DEPLOY_TARGET` ou `VINEXT_TRUST_PROXY`. Não há banco, token ou segredo obrigatório. O pacote de origem precisa conter `package.json`, o lockfile, `app`, `lib`, `config`, `public`, `scripts` e as configurações do Next.js/TypeScript/PostCSS. Envie a raiz completa do repositório, sem `node_modules`, `.next` ou `dist`.

## Validação

```sh
npm ci
npm run build
npm test
npm run lint
npm run typecheck
npm start
```

O build valida a configuração editorial e verifica os arquivos reais do Next.js antes de devolver sucesso. Os testes iniciam `npm start`, fazem requisições HTTP e verificam páginas, metadados, links, favicon, script de interações, ativos versionados, gzip, cabeçalhos e bloqueio de arquivos internos.

## O que foi preservado

Copy, marca, favicon, estilos, ícones, animações, menu mobile, CTAs, páginas legais, configuração editorial e dados estruturados. Os 15 arquivos que compõem o conteúdo e a apresentação têm os mesmos hashes da versão anterior. Ver [relatório da migração](docs/HOSTINGER_MIGRATION_REPORT.md).

O modo editorial continua `preview`, com `noindex` e sitemap vazio enquanto os dados de publicação estão pendentes em `CONTENT_AND_DATA_PENDING.md`. A migração de hospedagem não confirma CRM ou domínio.

## Destino anterior

`npm run build:sites` e `npm run dev:sites` mantêm o destino opcional Cloudflare/Sites. Eles não fazem parte do deploy na Hostinger. `build:hostinger` e `start:hostinger` são apenas aliases dos novos comandos padrão, para instalações que já os selecionaram.

## Limites da validação

Build, servidor e testes foram executados localmente. A implantação no hPanel, o domínio público, TLS e o proxy real da Hostinger precisam ser conferidos após reimplantar. Não há acesso ao painel nesta sessão. A inspeção visual após a migração ficou pendente por falha do ambiente de prévia e bloqueio da revisão automática do navegador; a comparação do conteúdo renderizado e dos arquivos visuais passou.

Referências consultadas em 2 de setembro de 2026: [Next.js — deploy Node.js](https://nextjs.org/docs/app/guides/self-hosting), [Hostinger — configurações de build](https://docs.hostinger.com/node.js/build-settings).
