> **Atualização de hospedagem — 2 de setembro de 2026:** a execução principal agora é Next.js nativo (`npm run build` → `.next`; `npm start`). O diagnóstico e as medições abaixo registram a implementação original em Vinext/Sites. Para a arquitetura e validação atuais da Hostinger, consulte [docs/HOSTINGER_MIGRATION_REPORT.md](docs/HOSTINGER_MIGRATION_REPORT.md) e [HOSTINGER_DEPLOYMENT.md](HOSTINGER_DEPLOYMENT.md). O conteúdo, os dados editoriais e o plano de SEO foram preservados.

# Implementação, auditoria e operação — Dra. Rosimara Franco

Data da implementação: 1º de setembro de 2026. Documento técnico; não representa revisão clínica ou parecer jurídico. Dados profissionais e operacionais foram fornecidos pelo proprietário; os itens explicitamente pendentes não foram presumidos verdadeiros.

## 1. Resultado geral

Landing page implementada diretamente no código, com fluxo de solicitação por WhatsApp, telefone, rota, páginas de contato, privacidade e termos. Há HTML inicial renderizado, navegação nativa, design responsivo e instrumentação sem envio de dados.

**Status: versão privada para revisão, não liberação pública concluída.** CRM, domínio definitivo, confirmação do modelo particular e revisão profissional/jurídica continuam pendentes. Não foram inventados registros, fotos, procedimentos, depoimentos, coordenadas, horários ou URLs oficiais. A regra editorial de não afirmar especialização prevaleceu sobre a sugestão de H1 com “Pediatra”.

## 2. Stack e arquitetura identificadas

O diretório inicial não continha aplicação ou Git. A busca por Rosimara não identificou projeto correspondente nos Sites disponíveis nem repositório correspondente na conta GitHub consultada; a Library retornou o briefing. Isso não prova inexistência em outras contas ou repositórios não identificados. Nenhum CRM ou projeto anterior foi alterado.

Foi criado projeto no starter suportado: React 19.2.6, TypeScript 5.9.3, Vinext 0.0.50, Vite 8.0.13, App Router e Cloudflare Worker. Os pacotes do starter e lockfile foram mantidos; sem nova biblioteca de animação, analytics, mídia ou componentes. Nenhum banco provisionado. CSS próprio, fontes de sistema/Georgia, ícones Lucide já disponíveis. O código principal está em Server Components; não é SPA com conteúdo vazio até o JavaScript.

Não havia AGENTS.md específico, aplicação prévia, domínio ou experiência anterior para auditar visualmente. README, package.json, configuração Vite/Next, Worker, scripts, manifest de hospedagem e testes do starter foram inspecionados. O projeto de publicação é independente do CRM do proprietário.

## 3. Auditoria e prioridades

P0 = impede divulgação ou pode induzir informação falsa; P1 = essencial à qualidade/medição; P2 = evolução após confirmação.

| Problema | Evidência | Impacto | Prioridade | Correção | Arquivo |
|---|---|---|---|---|---|
| Projeto alvo não disponível | Diretório sem código/Git; nenhum site correspondente identificado | Não há baseline anterior comparável | P1 | Nova implementação autorizada pelo briefing | README.md |
| CRM/RQE não confirmados | Campos explicitamente pendentes | Identificação e especialização não podem ser presumidas | P0 | Registros omitidos, “atendimento pediátrico”, bloqueio editorial para divulgação | config/site.json; scripts/validate-publication.mjs |
| Domínio canônico ausente | Proprietário não forneceu origem definitiva | Canonical/sitemap públicos não podem apontar para URL inventada | P0 | Revisão privada; origem central e ativação conjunta de SEO público | lib/site.ts; app/robots.ts; app/sitemap.ts |
| Serviços/idade/fotos/avaliações sem validação | Briefing condiciona publicação | Risco de falsa representação | P0 | Somente consulta geral informada; slots pendentes desativados | app/page.tsx; CONTENT_AND_DATA_PENDING.md |
| Conteúdo e metadados iniciais do starter | Inglês, título genérico, nenhum NAP | Sem relevância local | P1 | pt-BR, título, descrição, NAP consistente e HTML completo | app/layout.tsx; app/components/ui.tsx |
| Nenhum fluxo de conversão do consultório | Starter sem CTAs | Visitante não solicita horário | P1 | WhatsApp fornecido, telefone, rota e três passos | app/page.tsx; app/components/ui.tsx |
| Potencial PII por instrumentação genérica | URLs/UTMs e links podem conter dados | Privacidade e medição incorreta | P0 | Allowlist de eventos, contextos e caminhos; nenhum envio externo | public/site.js; tests/analytics.test.mjs |
| Navegação e layout móveis inexistentes | Starter não cobre requisito | Atrito no agendamento | P1 | Menu acessível, Escape/foco, CTA fixo com espaço de rodapé | public/site.js; app/globals.css |
| Textos pequenos e junção no H1 mobile | Inspeção visual da primeira versão | Legibilidade e fluidez | P1 | Tamanhos ajustados, quebra/espaço corrigidos | app/globals.css; app/page.tsx |
| Ausência de páginas legais específicas | Starter sem política | Falta de transparência | P1 | Textos descrevem funcionamento real, sem formulários fictícios | app/privacidade; app/termos; app/contato |
| Cabeçalhos e aliases não configurados | Worker inicial sem política específica | Defesa e consistência de origem | P1 | CSP, nosniff, no-referrer, Permissions-Policy, DENY e 301 por allowlist | worker/index.ts |
| Contas Google e domínio inacessíveis | Não fornecidos | Sem inspeção/medição de produção | P1 | Plano operacional e testes explicitamente pendentes | Este relatório |
| Prévia apresentou erro no módulo virtual de desenvolvimento | Console: importação dinâmica do entry-browser do Vite falhou | Hidratação da prévia não validada integralmente | P1 | HTML e script nativo testados; build de produção passou; verificar runtime final | Seção 14 |

## 4. UX/UI e identidade visual

Paleta solicitada: fundo quente, petróleo, verde suave, branco e pequenos acentos terrosos. Títulos em Georgia e texto funcional em Segoe UI/Arial, sem download de fontes. O hero usa composição tipográfica com “20+” e a biografia fornecida; não representa uma fotografia ou depoimento da médica.

Cabeçalho compacto, grids assimétricos, painel de localização por sala/endereço, seções contínuas, botões contrastantes e FAQ integralmente visível. Sem carrossel, autoplay, mapa pesado, partículas ou imagem clínica genérica. Monograma “rf” é uma proposta visual da revisão, não logotipo oficial validado.

Menu de divulgação nativo, links reais, foco visível, skip link, alvos de toque, estrutura semântica, apoio a movimento reduzido. O conteúdo permanece presente antes das animações. A barra móvel recebe espaço ao fim do documento e margem de rolagem para foco.

## 5. Estrutura final

1. Pular para o conteúdo.
2. Cabeçalho, marca textual, âncoras e CTA.
3. Hero, proposta, experiência/biografia, WhatsApp e rota.
4. Faixa com experiência, cuidado individualizado, particular e localização.
5. Sobre a Dra. Rosimara.
6. Consulta pediátrica geral e espaço de escuta.
7. Alergias: codificada e desativada até confirmação.
8. Atendimento acolhedor: escuta, individualização e clareza.
9. Avaliações: omitidas integralmente porque não foram fornecidas.
10. Como agendar em três passos.
11. Localização textual, telefone e links externos.
12. Seis dúvidas administrativas visíveis.
13. CTA final.
14. Rodapé com NAP, aviso e páginas legais.

Rotas reais: `/`, `/contato`, `/privacidade`, `/termos`; página 404 própria. Não foram criadas páginas repetidas por bairro.

## 6. Copy e conversão

O objetivo é solicitar disponibilidade, não prometer vaga ou resultado médico. Texto centrado na decisão dos responsáveis: quem atende, abordagem, endereço, como conversar e quem confirma o horário. Não há medo, culpa, escassez, superioridade ou promessa de cura.

O H1 efetivo é “Cuidado em Alcântara com experiência, carinho e atenção.”, acompanhado do eyebrow “Atendimento pediátrico particular”. Serviços, idade e especialidades incertas foram omitidos. O nome e telefone públicos são uniformes: Dra. Rosimara Franco e +55 21 98548-7650. Consultório Medico permanece nome do local. O WhatsApp abre mensagem genérica fornecida, sem sintomas ou dados da criança.

## 7. Palavras-chave por intenção

| Intenção | Termos e local de uso | Condição |
|---|---|---|
| Buscar atendimento local | atendimento pediátrico em Alcântara / São Gonçalo | Title, hero, localização |
| Solicitar consulta | consulta pediátrica, agendamento pelo WhatsApp | Atendimentos, passos e CTAs |
| Encontrar profissional | Dra. Rosimara Franco | Marca, sobre, título e rodapé |
| Chegar ao endereço | Consultório Medico, Estrada Raul Veiga, sala 709 | Localização e contato |
| Buscar especialista | pediatra em Alcântara/São Gonçalo | Somente após validar RQE e adequar título |
| Buscar serviços específicos | alergias, desenvolvimento, puericultura, vacinação etc. | Somente após confirmação; não publicados para capturar tráfego |

Sem densidade fixa, keywords ocultas, meta keywords, “perto de mim” forçado, backlinks comprados ou páginas locais duplicadas.

## 8. Arquivos criados e modificados

| Grupo | Arquivos |
|---|---|
| Conteúdo e layout | app/page.tsx, app/layout.tsx, app/components/ui.tsx, app/globals.css, app/not-found.tsx |
| Legais/contato | app/privacidade/page.tsx, app/termos/page.tsx, app/contato/page.tsx |
| Dados/SEO | config/site.json, lib/site.ts, app/robots.ts, app/sitemap.ts |
| Interação/ativo | public/site.js, public/favicon.svg |
| Runtime | worker/index.ts, cloudflare-env.d.ts, .openai/hosting.json |
| Qualidade | scripts/validate-publication.mjs, scripts/measure-build.mjs, scripts/prepare-visual-qa.mjs, tests/rendered-html.test.mjs, tests/analytics.test.mjs |
| Configuração | scripts/build-verified.sh, eslint.config.mjs, package.json, .gitignore |
| Documentação | README.md, SEO_IMPLEMENTATION_REPORT.md, CONTENT_AND_DATA_PENDING.md, docs/BUILD_METRICS.json, docs/BROWSER_QA.json |

O lint permite âncoras nativas deliberadamente nas rotas da página. Elas preservam navegação normal e o script de aprimoramento entre documentos. O teste genérico do catálogo foi mantido como referência em docs/starter-ui-contracts.test.mjs; o contrato de placeholder foi substituído por testes do produto. Ícones decorativos do starter sem uso foram removidos. A configuração e o lockfile dos pacotes foram preservados.

## 9. Resumo do código

Configuração central alimenta dados, apresentação condicional, metadados, indexação e esquema. O validador impede `public` com domínio, CRM, aprovação editorial, confirmação de particular ou revisão legal ausentes. Dados pendentes são omitidos; preencher integrações não suportadas dispara erro, evitando ativação enganosa.

Server Components entregam o conteúdo no HTML. JavaScript próprio de aproximadamente 3 KB cuida de menu, Escape/foco, IntersectionObserver e eventos locais. Ainda existe o bundle padrão React/Vinext: não afirmar que o total de JavaScript é apenas 3 KB.

O Worker aplica cabeçalhos, mantém HSTS em HTTPS e redireciona origens alternativas cadastradas para a origem confirmada com 301. O CSP atual usa `unsafe-inline` para a hidratação do framework e estilos: é uma limitação de endurecimento, não uma CSP baseada em nonce. Sem campos de entrada, conteúdo remoto ou HTML fornecido por visitantes. Validação por nonce/hash é melhoria indicada se houver conteúdo dinâmico futuro. Regras de cache de ativos versionados são emitidas no build; comportamento final da CDN precisa ser verificado no domínio público.

## 10. Metadados finais da revisão

| Campo | Valor atual |
|---|---|
| Idioma | pt-BR |
| Title | Atendimento pediátrico em Alcântara, São Gonçalo \| Dra. Rosimara Franco |
| Description | Atendimento pediátrico particular no Consultório Medico, em Alcântara, São Gonçalo. Conheça a Dra. Rosimara Franco e solicite seu agendamento. |
| Robots | noindex, nofollow — revisão privada intencional |
| Canonical | Omitida até confirmar domínio |
| Open Graph | website, pt_BR, nome, título e descrição; URL/imagem omitidas |
| Twitter/X | summary; título e descrição; sem imagem fictícia |
| Theme color | #286D78 |
| Favicon | SVG monograma proposto; oficial e apple-touch-icon pendentes |

No modo público validado: canonical absoluta própria em cada rota, robots `index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1`. OG real e summary_large_image só após receber a imagem autorizada. A rota privada de hospedagem não foi usada como domínio definitivo.

## 11. JSON-LD efetivo

Um único graph com Person, sem registro, URL ou entidade clínica presumidos:

```json
{"@context":"https://schema.org","@graph":[{"@type":"Person","name":"Dra. Rosimara Franco","description":"Atendimento pediátrico","telephone":"+55 21 98548-7650","address":{"@type":"PostalAddress","streetAddress":"Estrada Raul Veiga, 500, sala 709, Alcântara","addressLocality":"São Gonçalo","addressRegion":"RJ","postalCode":"24710-480","addressCountry":"BR"}}]}
```

Com origem confirmada, o gerador inclui WebSite e WebPage com IDs absolutos. MedicalClinic depende de confirmação da entidade. Sem Review, aggregateRating, FAQPage ou VideoObject. JSON parse e fidelidade dos dados passaram nos testes locais; Schema Markup Validator e Rich Results Test externos permanecem pendentes. Elegibilidade não garante resultado destacado. [Diretrizes de dados estruturados](https://developers.google.com/search/docs/appearance/structured-data/sd-policies) e [avaliações autorreferentes](https://developers.google.com/search/docs/appearance/structured-data/review-snippet).

## 12. Robots e sitemap

Revisão: `/robots.txt` responde 200 com `User-agent: *` e `Allow: /`; sem sitemap canônico fictício. `/sitemap.xml` responde 200 com urlset vazio. Proteção real depende do acesso privado e noindex no HTML/HTTP; robots.txt não é controle de acesso.

Produção validada: sitemap com home, contato, privacidade e termos, somente origem confirmada. `lastmod` corresponde à data real de alteração do conteúdo em configuração; atualizar somente quando houver alteração significativa. Sem priority ou changefreq. O modo público retira noindex junto da geração das URLs. Verificar o deploy final, pois a plataforma também pode aplicar cabeçalhos. [Orientações de sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).

## 13. Eventos e operação Google

| Evento | Gatilho implementado | Transmissão atual |
|---|---|---|
| cta_whatsapp | Clique em CTA | Evento local, sem rede |
| appointment_start | Mesmo clique inicia intenção de contato | Evento local, sem rede |
| click_phone | Link tel | Evento local, sem rede |
| click_directions | Link de rota | Evento local, sem rede |
| appointment_submit | Não há confirmação real de envio | Não emitido |
| video_start / video_complete | Não há vídeo | Não emitidos |

Envelope permitido: `event`, `page_path` de quatro rotas conhecidas e `context` de lista fechada. Sem URL completa, UTM livre, referrer, texto de link, telefone, nome, IP, e-mail, idade, sintomas ou histórico. Testes introduziram dados artificiais em URL/elementos e verificaram sua ausência no envelope.

### GA4/GTM

Criar uma propriedade e escolher GA4 direto **ou** GTM. Antes de ativar, implementar escolha de consentimento com recusa e revogação, revisar política e CSP, desativar coleta automática indesejada e Enhanced Measurement que envie URLs/cliques não filtrados. Usar `send_page_view:false` e controlar as visualizações se houver tagging; testar também page_location e page_referrer sanitizados. Não basta conectar a allowlist de cliques e deixar outras tags coletando livremente. [Configuração GA4](https://developers.google.com/analytics/devguides/collection/ga4/reference/config).

Assinar `clinic:analytics` somente quando autorizado pelo consentimento; mapear `context` como dimensão de baixa cardinalidade. Marcar cta_whatsapp ou appointment_start como evento principal de intenção, evitando contagem dupla no funil. Uma consulta marcada deve ser medida por confirmação real posterior, em sistema apropriado, sem PII. Validar DebugView e requisições reais após ativação. Atualizar regras do validador apenas junto do adaptador testado.

### Search Console

Verificar propriedade de domínio via DNS com a conta do proprietário; enviar sitemap público; inspecionar a URL canônica e as páginas legais; testar renderização e solicitar rastreamento quando adequado. Conferir canonical selecionada, páginas indexadas, exclusões, erros e HTTPS. Acompanhar impressões, cliques, CTR e consultas locais, separando marca e busca de atendimento. Não conectar nem inspecionar conta não fornecida.

### Google Business Profile

Reivindicar/verificar a ficha real; usar nome oficial sem palavras-chave extras; categoria Pediatra somente se corresponder ao registro e ao negócio. Manter NAP exatamente igual, horários regulares/especiais verdadeiros, domínio confirmado e link de agendamento. Adicionar apenas fotos autorizadas de fachada, recepção, consultório e profissional. Corrigir duplicatas com os procedimentos oficiais; criar citações só em diretórios legítimos.

Solicitar avaliações de forma neutra, sem recompensa, filtragem por satisfação ou pressão. Responder sem dados clínicos ou confirmação pública de vínculo de paciente. Não publicar aqui avaliações até receber fonte, texto, autor, data e autorização pertinentes. [Orientações do Google para classificação local](https://support.google.com/business/answer/7091?hl=pt-BR).

UTMs sugeridas, anexadas somente ao domínio confirmado:

- Perfil: `/?utm_source=google&utm_medium=organic&utm_campaign=google_business_profile`
- YouTube: `/?utm_source=youtube&utm_medium=video&utm_campaign=apresentacao_consultorio`
- Campanha específica: vocabulário fechado sem nomes de pessoas, condições de saúde ou dados de menores.

Canonical permanece limpa. A implementação atual não persiste nem transmite UTMs.

## 14. Testes e métricas antes/depois

**Antes:** não havia página identificada, domínio, tráfego, Lighthouse ou série de CWV. Portanto não existe melhoria percentual medida contra aplicação anterior. O starter não é comparador clínico/comercial válido.

Métricas do build final: HTML 74.098 bytes (11.909 bytes gzip), CSS 20.937 bytes (5.037 bytes gzip), script próprio 2.932 bytes (1.150 bytes gzip). Bundles JavaScript de framework totalizam 272.620 bytes brutos e 84.666 bytes gzip; são custos adicionais reais. Compressão calculada localmente, não medida na rede pública.

**Depois:** build de produção, lint e TypeScript executados; testes de contrato executados contra o Worker gerado. Ver métricas exatas em `docs/BUILD_METRICS.json`.

| Verificação | Resultado / limite |
|---|---|
| Build Vinext/Vite | Passou; framework registra classificação estática de rotas como Unknown, sem falha de compilação |
| Lint e TypeScript | Passaram após correções |
| Testes automatizados | 7 contratos: HTML, rotas/status, NAP, anchors/CTAs, JSON-LD, bloqueios editoriais, envelopes sem PII e movimento reduzido |
| Renderização sem depender de interação | Nome, conteúdo principal, serviços, NAP, FAQ e metadados no HTML inicial |
| Mobile/tablet/desktop | Inspeção de HTML de produção com CSS real em iframes de 320/390/768/1280px; sem overflow nas quatro larguras |
| Viewport útil nas medições | 305/375/753/1265px, após barra vertical de 15px; resultados conservadores |
| Menu | Abrir, aria-expanded, Escape e retorno de foco verificados no mobile |
| Skip link | Enter levou a main com estado active na árvore do navegador |
| Acessibilidade | Estrutura/nomes/foco inspecionados; não equivale a auditoria completa WCAG ou teste com NVDA/VoiceOver |
| Movimento reduzido | Regra CSS e teste comportamental do observador passaram; emulação de preferência do sistema não disponível |
| Status | Home, legais, robots e sitemap 200 em requisições diretas ao Worker; rota inexistente 404 |
| Canonical/noindex | Ausência de URL fictícia e noindex de revisão conferidos; produção pública ainda não ativada |
| WhatsApp/telefone/rota | Valores e links validados, sem enviar mensagens, fazer ligação ou marcar consulta de teste |
| JSON-LD | Parse, nó permitido e NAP passaram; validadores externos pendentes |
| Dados pessoais | Allowlist testada; nenhuma tag externa instalada |
| Favicon | SVG presente; branding oficial pendente |
| Imagens/OG/vídeo | Não fornecidos; otimização e testes não aplicáveis ainda |
| Lighthouse | Não executado: runner não disponível na superfície de navegador autorizada; nenhuma pontuação atribuída |
| PageSpeed/CrUX | Pendente de URL pública indexável e amostra; versão privada não é alvo válido |
| Search Console/GBP | Pendente de domínio e acesso do proprietário |
| Hidratação na prévia | Módulo virtual de desenvolvimento falhou no navegador; não bloqueou HTML/CTAs/menu nativo. Inspeção responsiva usou HTML de produção sem hidratação. Não afirmar E2E completo do runtime público |
| CSP | Cabeçalho conferido em resposta do Worker; execução completa sob CSP no domínio público ainda deve ser validada |

Contrastes calculados: CTA branco/petróleo 5,92:1; texto principal/fundo 12,25:1; texto secundário/fundo 5,87:1; CTA final 7,51:1; texto do cartão quente 5,35:1. Cálculo não substitui auditoria de todos os estados.

Os bytes locais não são LCP/INP/CLS. Metas de campo continuam LCP ≤2,5s, INP ≤200ms e CLS ≤0,1 no p75; nenhuma aprovação foi declarada sem dados reais. [Definições e limites de Core Web Vitals](https://web.dev/articles/vitals).

## 15. Pendências do proprietário

Documento completo em `CONTENT_AND_DATA_PENDING.md`. Prioridade imediata: CRM-RJ/nome formal; RQE se for usar especialidade; domínio; revisão da copy; particular; entidade do consultório e responsável pelos dados. Em seguida fotos/logotipo/OG, faixa etária, serviços, horários, pagamentos, cancelamento, Google Maps oficial, perfis e avaliações.

A identidade profissional deve ser conferida antes da publicidade pública. Omitir um registro desconhecido na revisão não elimina a necessidade de identificação na divulgação. [Orientações de publicidade médica do CFM](https://publicidademedica.cfm.org.br/resolucao/o-que-muda).

Política de privacidade foi escrita para ausência de formulários/rastreadores e links externos reais. Identidade do controlador, operadores e retenção exigem revisão jurídica/operacional; não foi emitida declaração de conformidade integral LGPD. [Guia de cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais).

## 16. Checklist de publicação

- [x] Implementação de landing page e páginas legais/contato.
- [x] Dados confirmados centralizados e incertezas fora da UI/JSON-LD.
- [x] Build, lint, TypeScript e testes locais.
- [x] Verificação responsiva e navegação principal.
- [ ] Confirmar dados/editorial/jurídico descritos acima.
- [ ] Aprovar identidade gráfica e fornecer fotos/OG oficiais, se usados.
- [ ] Configurar domínio, DNS, TLS e hosts alternativos sob controle.
- [ ] Ativar modo público validado e acesso público somente após revisão.
- [ ] Conferir no domínio: HTTP→HTTPS/alias 301; home 200; erro real 404; canonical única sem UTM; ausência de noindex; robots/sitemap.
- [ ] Testar assets, cabeçalhos, compressão, cache e hidratação sob CSP final.
- [ ] Lighthouse nas quatro categorias, PageSpeed mobile/desktop, testes com leitor de tela e zoom 200%.
- [ ] Schema Markup Validator/Rich Results Test.
- [ ] Search Console: DNS, sitemap e inspeção canônica.
- [ ] Verificar Business Profile e consistência NAP.
- [ ] Se instalar analytics: consentimento, política/CSP, tags sem duplicação e teste de ausência de PII.
- [ ] Registrar a primeira linha de base de tráfego, conversões de intenção e CWV.

## 17. Acompanhamento em 30, 60 e 90 dias

| Prazo após publicação pública | Ações | Evidência esperada |
|---|---|---|
| 0–30 dias | Corrigir pendências; indexação, canonical e 404; validar perfil local; fotos oficiais; medir cliques e perguntas da equipe | Sitemap processado, URLs inspecionadas e linha de base de intenção |
| 31–60 dias | Avaliar consultas/CTR e abandono; melhorar FAQ com dúvidas reais; conferir CWV de campo se houver amostra; validar qualidade das solicitações sem dados clínicos no analytics | Comparação por período e ações concretas, sem prometer causalidade |
| 61–90 dias | Revisar copy, perfil e fotos; reavaliar desempenho e conteúdo; priorizar gargalos observados | Relatório de resultados e plano enxuto do próximo ciclo |

### Conteúdo de apoio enxuto, sempre revisado pela profissional

| Período | Tema | Revisão necessária |
|---|---|---|
| Mês 1 | Como funciona a primeira consulta; guia de localização na Estrada Raul Veiga | Fluxo real, faixa etária e acesso confirmado |
| Mês 2 | O que levar à consulta; como organizar a caderneta/histórico | Lista aprovada pela médica; sem orientar envio de documentos pelo site |
| Mês 3 | Acompanhamento do crescimento e desenvolvimento | Confirmar serviço, autoria, CRM/RQE e revisão clínica datada |

Não foram publicados artigos clínicos. Se forem criados, registrar autor/revisor real, CRM/RQE confirmados, revisão verdadeira e fontes primárias adequadas (Ministério da Saúde, SBP, OMS), distinguindo educação de orientação individual.

Imagens: fotografias autênticas, alt factual, arquivos descritivos, dimensões e responsividade. [Orientações para Google Images](https://developers.google.com/search/docs/appearance/google-images).

Se a descoberta em resultados de vídeo for objetivo próprio, avaliar uma página de exibição dedicada com vídeo como conteúdo principal; um vídeo complementar na landing page não garante elegibilidade nos resultados de vídeo.

Vídeos opcionais: apresentação da médica/consultório, primeira consulta, preparação e localização. Canal oficial, título descritivo, legendas pt-BR, capítulos, transcrição revisada, thumbnail autorizada, data/duração reais e link com UTM. Incorporação visível, sem autoplay, youtube-nocookie e consentimento quando necessário; VideoObject apenas com dados reais, sem inventar contentUrl. [Descoberta de vídeo no Google](https://developers.google.com/search/docs/appearance/video). Sem compra de engajamento ou títulos alarmistas.

Esta implementação organiza a base técnica, editorial e local, mas não garante posição. Concorrência, distância, relevância, conteúdo, autoridade, avaliações legítimas, notoriedade, experiência real e tempo de rastreamento/reavaliação também influenciam os resultados. Não há promessa de primeira posição.
