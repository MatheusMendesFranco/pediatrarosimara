# Correção do verificador de build da Hostinger

Data: 2 de setembro de 2026. Revisão anterior: `e4ee94137f8cff622ee4f5ef2a717d1a2a2919d1`.

## Causa comprovada

O `next.config.ts` já não declarava `output: export` nem `output: standalone`. Mesmo assim, `scripts/verify-next-output.mjs` rejeitava qualquer manifesto com `config.output === "standalone"`, usando uma mensagem incorreta que apresentava essa restrição como exigência da Hostinger.

O próprio Next.js 16.2.6 define `output: standalone` quando `NEXT_PRIVATE_STANDALONE` está preenchida. Isso foi confirmado no código instalado (`next/dist/server/config-shared.js`). O loader ignora opções `undefined`/`null`; portanto, apenas adicionar `output: undefined` não elimina necessariamente esse padrão definido pelo ambiente.

A falha foi reproduzida sem modificar a configuração:

```sh
NEXT_PRIVATE_STANDALONE=1 npm run build
```

Antes da correção: o compilador terminou com sucesso, gerou as páginas e encerrou o comando com código 1 no verificador, com a mensagem `Hostinger requires the standard .next build served by next start.`

A origem exata da opção na conta Hostinger não foi inspecionada: não houve acesso ao ambiente do painel. A variável acima é um mecanismo reproduzido que produz exatamente a rejeição relatada, não uma afirmação de leitura das variáveis privadas da hospedagem.

## Alterações

- O verificador aceita os dois formatos de servidor do Next.js: padrão e standalone. Continua verificando manifests/BUILD_ID e rejeitando export estático ou pasta incompatível.
- `scripts/next-runtime.mjs` identifica o formato pelo manifesto produzido, inclusive após realocação e em uma subpasta de tracing. Não escolhe o modo apenas pela existência de uma pasta antiga.
- No standalone, o build inclui `public` e `.next/static` junto ao servidor gerado. Isso evita publicar sem favicon, CSS ou JavaScript de interações.
- `npm start` executa a entrada correta para o formato gerado, respeitando `PORT` e escutando em `0.0.0.0`.
- Não há mudanças em copy, CSS, animações, favicon, dados, metadados ou links.

O diretório de saída no painel permanece `.next`, framework Next.js, build `npm run build`, npm e Node 22.x. Não é necessário alternar o painel para outro framework ou diretório.

## Testes e limites

O pacote standalone corrigido passou por 18 testes, incluindo inicialização isolada fora do repositório, páginas HTTP, CSS, script de interações, favicon, privacidade de arquivos internos, metadados, cabeçalhos e política de redirecionamento. A execução padrão também é testada; nesse modo somente o caso exclusivo do pacote standalone é explicitamente pulado.

Validações finais de build padrão/standalone e Node 22 registradas em `HOSTINGER_BUILD_FIX_RESULTS.json`. O hPanel, o log completo da hospedagem e a URL pública não foram acessados. A correção de código não equivale a confirmar que o deploy público terminou.

Referência: [Next.js — standalone e cópia de public/static](https://nextjs.org/docs/app/api-reference/config/next-config-js/output).
