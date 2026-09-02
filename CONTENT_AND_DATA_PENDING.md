# Dados e conteúdo pendentes — Dra. Rosimara Franco

Data: 1º de setembro de 2026. Status editorial: **revisão privada**.

`TODO_CONFIRMAR` é estado de desenvolvimento. Dados desconhecidos ficam como `null`, lista vazia ou flag `false` em `config/site.json`; nenhum placeholder é exibido ao visitante. A biografia e a experiência foram fornecidas pelo proprietário, sem verificação independente.

| Dado | Estado | Tratamento e confirmação necessária |
|---|---|---|
| Marca oficial | TODO_CONFIRMAR | Usa Dra. Rosimara Franco; confirmar se há outra marca |
| Domínio HTTPS | TODO_CONFIRMAR | Sem canonical fictícia; preencher `publication.canonicalOrigin` |
| Nome civil e CRM-RJ | TODO_CONFIRMAR | Omitido; validar identificação antes de divulgação |
| RQE Pediatria | TODO_CONFIRMAR | Sem título “pediatra” ou “especialista” até validação |
| RQE Alergia e Imunologia | TODO_CONFIRMAR | Omitido; confirmar se aplicável |
| Faixa etária | TODO_CONFIRMAR | Não fixa limites ou inclui bebês/adolescentes sem confirmação |
| Serviços e procedimentos | TODO_CONFIRMAR | Apenas atendimento/consulta pediátrica geral informado; demais flags desativadas |
| Queixas alérgicas e apresentação profissional | TODO_CONFIRMAR | Seção codificada, omitida até validação do serviço e da apresentação |
| Dias e horários regulares/especiais | TODO_CONFIRMAR | Consultar equipe; não aparecem no JSON-LD |
| Cancelamento e reagendamento | TODO_CONFIRMAR | Sem regra inventada |
| Pagamento e valores | TODO_CONFIRMAR | Sem preços, parcelamento ou convênio inventados |
| Permanência do atendimento particular | TODO_CONFIRMAR | Informação atual na revisão; reconfirmar antes da divulgação |
| Coordenadas | TODO_CONFIRMAR | `geo` omitido; sem mapa aproximado |
| Link oficial Google Maps/Business Profile | TODO_CONFIRMAR | Busca por endereço fornecida; `hasMap` oficial omitido |
| Entidade legal do consultório | TODO_CONFIRMAR | Consultório Medico é local; MedicalClinic omitido até esclarecer a entidade |
| Instagram | TODO_CONFIRMAR | Link omitido |
| Canal YouTube | TODO_CONFIRMAR | Link, iframe e VideoObject omitidos |
| E-mail profissional | TODO_CONFIRMAR | Usa contato telefônico fornecido |
| Fotos da médica/consultório e autorizações | TODO_CONFIRMAR | Sem imagens atribuídas falsamente à médica; composição tipográfica |
| Eventuais imagens de menores | TODO_CONFIRMAR | Exigir autorização válida e revisar antes de integrar |
| Logotipo e favicon oficiais | TODO_CONFIRMAR | Marca textual e monograma “rf” são propostas da revisão, não identidade oficial validada |
| Open Graph oficial 1200×630 | TODO_CONFIRMAR | og:image e summary_large_image omitidos |
| Estacionamento e acessibilidade física | TODO_CONFIRMAR | Nenhuma promessa sobre acesso, vagas, elevadores ou transporte |
| Avaliações e links de origem | TODO_CONFIRMAR | Sem seção, notas, Review ou aggregateRating |
| Materiais a levar à consulta | TODO_CONFIRMAR | Apenas seguir orientações da equipe; sem lista clínica |
| Orientação de emergência | TODO_CONFIRMAR | Só delimita canal administrativo; texto deve ser revisado |
| Revisão da copy | TODO_CONFIRMAR | Registrar aprovação real em `publication.approvedAt` |
| Responsável técnico / página aplicável | TODO_CONFIRMAR | Validar entidade e necessidade com a responsável |
| Responsável legal pelos dados | TODO_CONFIRMAR | Confirmar identidade, canais e atualizar política |
| Retenção e operadores | TODO_CONFIRMAR | Confirmar contratos de hospedagem e fluxo do WhatsApp; sem prazos inventados |
| GA4/GTM e consentimento | TODO_CONFIRMAR | Eventos locais preparados; nenhuma tag ou transmissão |
| Search Console, DNS e Business Profile | TODO_CONFIRMAR | Acessos necessários para verificações externas |

## Liberação

1. Conferir registros e informações com a profissional; não inferir por homônimos.
2. Preencher configuração e revisar texto visível, NAP, metadados e JSON-LD juntos.
3. Serviços opcionais exigem aprovação. Fotos, avaliações, vídeos, horários e integrações são slots de desenvolvimento: alguns precisam de renderer específico, não basta preencher o valor.
4. O validador bloqueia mídia/avaliações/analytics sem implementação específica. Alterar a regra somente junto da integração testada.
5. Confirmar domínio, CRM, atendimento particular, copy, responsável de dados e revisão legal. Alterar modo para `public` e executar build, lint, TypeScript, testes e QA antes da divulgação.

Imagens autorizadas: WebP/AVIF, tamanhos responsivos, width/height, srcset/sizes, alt factual; LCP sem lazy loading e imagens inferiores com lazy loading. Remover EXIF desnecessário. Criar OG 1200×630 e apple-touch-icon reais após aprovação. Não publicar menores sem autorização válida.
