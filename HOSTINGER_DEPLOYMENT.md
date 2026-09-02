# Deploy na Hostinger

## Configuração no hPanel

Na aplicação Node.js conectada ao repositório `MatheusMendesFranco/pediatrarosimara`, abra **Settings & Redeploy / Configurações e reimplantação** e use:

| Campo | Valor |
| --- | --- |
| Branch | `main` |
| Application type / Framework | `Other` / Outro, com servidor Node.js |
| Node.js | `24.x` |
| Package manager | `npm` |
| Root directory | `/` (raiz do repositório) |
| Build script | `build:hostinger` |
| Comando, se o painel pedir o comando completo | `npm run build:hostinger` |
| Output directory | `.next` |
| Entry file, relativo à raiz da aplicação | `.next/server.js` |

O build agora copia o pacote standalone completo para `.next`, atendendo à pasta que já estava configurada no painel. Após conferir o script e o arquivo de entrada, execute **Redeploy** usando o commit mais recente.

Escolha o tipo `Other` porque a implementação usa Vinext. A pasta `.next` contém um servidor Node.js completo; ela não transforma o pacote em um build nativo Next.js nem deve ser servida como arquivos estáticos. O arquivo de entrada é `.next/server.js`.

Se você já alterou o painel para saída `dist/standalone` e entrada `dist/standalone/server.js`, essa combinação continua funcionando. Use sempre a pasta e a entrada correspondentes.

## Ambiente de execução

- `NODE_ENV=production`.
- `VINEXT_TRUST_PROXY=1` atrás do proxy gerenciado da Hostinger, para reconhecer `X-Forwarded-Proto: https` e evitar redirecionamentos repetidos quando o domínio canônico for confirmado.
- `HOST=0.0.0.0` já é o padrão do servidor.
- `PORT` é lido do ambiente; respeite a porta fornecida pela plataforma. Na execução local, o padrão é `3000`.
- Não configure `VINEXT_TRUSTED_HOSTS` com curingas. O servidor ignora `X-Forwarded-Host` não autorizado.

As dependências de desenvolvimento precisam estar disponíveis durante o build, pois incluem Vinext e Vite. Caso a instalação use `NODE_ENV=production` e omita essas dependências, defina `NPM_CONFIG_INCLUDE=dev` na fase de instalação/build. O pacote final inclui suas dependências de execução.

Não há banco de dados, chave de API ou segredo obrigatório para esta landing page.

## O que o código faz

`build:hostinger` define `DEPLOY_TARGET=hostinger` somente durante o build. Esse destino:

1. Ativa `output: "standalone"` no `next.config.ts`.
2. Usa o ambiente Node.js do Vinext sem carregar o plugin de execução Cloudflare.
3. Reutiliza `worker/index.ts` como handler HTTP, preservando cabeçalhos de segurança e a lógica de redirecionamento canônico.
4. Gera `dist/standalone/server.js`, `dist/standalone/dist/client`, `dist/standalone/dist/server` e as dependências necessárias em `dist/standalone/node_modules`.
5. Depois que o build termina com sucesso, `scripts/build-verified.sh` executa `scripts/copy-hostinger-output.mjs`: valida os arquivos essenciais, substitui a saída anterior `.next` e copia todo o pacote para ela, incluindo servidor, assets e dependências. O build falha se o pacote estiver incompleto ou a cópia falhar.

O script padrão `npm run build` continua disponível para Cloudflare/Sites. Não há alteração de copy, endereço, telefone ou links nesta adaptação.

O `package-lock.json` permanece igual e deve ser usado na instalação. Arquivos compilados e `node_modules` não são enviados ao GitHub; a Hostinger os gera no deploy.

## Validação local

Com Linux, Node.js 24 e dependências instaladas:

```sh
npm run build:hostinger
npm test
npm run test:hostinger
npm run lint
npm run typecheck
npm run start:hostinger
```

Também é possível iniciar diretamente:

```sh
node .next/server.js
```

Os testes HTTP rodam cópias isoladas de `.next` e `dist/standalone`. Verificam início do processo, home, contato, privacidade, termos, robots, sitemap, CSS, JavaScript, favicon, compressão Brotli, cabeçalhos de segurança e resposta 404 para arquivos internos.

## Pendências após o envio ao GitHub

- Aplicar os campos acima no hPanel e confirmar o deploy da Hostinger. O painel não foi acessado por esta implementação.
- Conferir no domínio da Hostinger as páginas e os botões de WhatsApp, telefone e rota.
- Confirmar o domínio definitivo e os dados em `CONTENT_AND_DATA_PENDING.md` antes de habilitar a indexação. A adaptação de hospedagem mantém o modo editorial atual: `preview`, `noindex` e sitemap vazio; não inventa domínio ou registros profissionais.

## Referências oficiais

- [Hostinger — opções de build, pasta de saída e arquivo de entrada](https://docs.hostinger.com/node.js/build-settings).
- [Hostinger — configurar e publicar uma aplicação Node.js](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/).
- [Vinext — documentação de saída standalone](https://github.com/cloudflare/vinext#standalone-output).

Documentação consultada em 2 de setembro de 2026.
