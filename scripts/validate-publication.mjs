import { readFileSync } from 'node:fs';
const site=JSON.parse(readFileSync(new URL('../config/site.json',import.meta.url),'utf8'));
export function publicationErrors(config) {
  const errors=[];
  if (!['preview','public'].includes(config.publication.mode)) errors.push('Invalid publication mode');
  const origin=config.publication.canonicalOrigin;
  if(origin){try{const u=new URL(origin);if(u.protocol!=='https:'||u.username||u.password||u.search||u.hash||u.pathname!=='/'||u.origin!==origin)errors.push('Canonical must be an HTTPS origin, without path/query/trailing slash');}catch{errors.push('Invalid canonical origin');}}
  if(config.publication.mode==='public'){
    if(!origin)errors.push('TODO_CONFIRMAR: domínio HTTPS');
    if(!config.professional.crm)errors.push('TODO_CONFIRMAR: identificação CRM-RJ');
    if(!config.publication.approvedAt)errors.push('TODO_CONFIRMAR: revisão profissional da copy');
    if(!config.publication.privateCareReconfirmed)errors.push('TODO_CONFIRMAR: atendimento particular');
    if(!config.publication.legalReviewed)errors.push('TODO_CONFIRMAR: revisão legal/privacidade');
    if(!config.privacy.controllerLegalName)errors.push('TODO_CONFIRMAR: responsável pelo tratamento');
  }
  if(config.services.allergy&&!config.services.allergyPresentationApproved)errors.push('Alergias requerem validação da atuação e apresentação profissional');
  if(config.professional.rqeAllergy&&!config.professional.crm)errors.push('RQE requer CRM confirmado');
  if(config.professional.rqePediatrics&&!config.professional.crm)errors.push('RQE requer CRM confirmado');
  // Pending integrations cannot be enabled by filling an ID alone.
  if(config.analytics.provider||config.analytics.measurementId)errors.push('Analytics requer adaptador com consentimento, CSP e política revisados antes de habilitar');
  if(config.reviews.length||config.video||Object.values(config.assets).some(Boolean))errors.push('Novos ativos/avaliações/vídeo exigem integração e validação específica antes de publicar');
  return errors;
}
if(process.argv[1]?.endsWith('validate-publication.mjs')){const errors=publicationErrors(site);if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log(`Publication configuration valid: ${site.publication.mode}`);}
