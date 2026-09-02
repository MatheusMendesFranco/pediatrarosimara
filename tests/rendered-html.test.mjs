import assert from 'node:assert/strict';
import test from 'node:test';
import {readFileSync} from 'node:fs';
import {publicationErrors} from '../scripts/validate-publication.mjs';
const {default:worker}=await import('../dist/server/index.js');
const site=JSON.parse(readFileSync(new URL('../config/site.json',import.meta.url),'utf8'));
const get=path=>worker.fetch(new Request(`https://test.invalid${path}`,{headers:{accept:'text/html'}}),{ASSETS:{fetch:async()=>new Response('Not found',{status:404})}},{waitUntil(){},passThroughOnException(){}});
let html;
test('SSR home: one H1, Portuguese, truthful NAP and no invented credentials',async()=>{
 const res=await get('/');assert.equal(res.status,200);html=await res.text();
 assert.equal((html.match(/<h1\b/g)||[]).length,1);assert.match(html,/<html lang="pt-BR"/);
 assert.match(html,/Dra\. Rosimara Franco/);assert.match(html,/Estrada Raul Veiga, 500, sala 709/);
 assert.match(html,/24710-480/);assert.match(html,/Pular para o conteúdo/);
 assert.doesNotMatch(html,/TODO_CONFIRMAR|Starter Project|aggregateRating|FAQPage|"@type":"Review"/);
 assert.doesNotMatch(html,/RQE|CRM-RJ|Atenção às queixas alérgicas/);
 assert.match(html,/noindex/);assert.equal(res.headers.get('x-robots-tag'),'noindex, nofollow');
 assert.equal(res.headers.get('x-content-type-options'),'nosniff');assert.match(res.headers.get('content-security-policy'),/frame-ancestors 'none'/);
});
test('all sections labelled; anchors point to existing IDs; CTAs use exact destinations',async()=>{
 const s=html||await(await get('/')).text();
 for(const section of s.matchAll(/<section\b([^>]*)>/g))assert.match(section[1],/aria-labelledby=/);
 const ids=new Set([...s.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]));
 for(const anchor of s.matchAll(/href="\/?#([^"]+)"/g))assert.ok(ids.has(anchor[1]),anchor[1]);
 assert.ok(s.includes(site.links.whatsapp.replaceAll('&','&amp;')));assert.ok(s.includes('tel:'+site.practice.phoneLink));
 assert.ok(s.includes(site.links.directions.replaceAll('&','&amp;')));
});
test('JSON-LD has confirmed Person and no fictional URLs or credentials',async()=>{
 const s=html||await(await get('/')).text();const raw=s.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1];
 const graph=JSON.parse(raw);assert.equal(graph['@context'],'https://schema.org');assert.equal(graph['@graph'].length,1);
 const p=graph['@graph'][0];assert.equal(p.name,site.professional.name);assert.equal(p.telephone,site.practice.phone);assert.equal(p.address.postalCode,site.practice.postalCode);assert.ok(!p.url);assert.ok(!p.hasCredential);
});
test('legal routes, robots, sitemap, missing URL and headers',async()=>{
 for(const route of ['/privacidade','/termos','/contato']){const r=await get(route);assert.equal(r.status,200,route);const s=await r.text();assert.equal((s.match(/<h1\b/g)||[]).length,1);assert.match(s,/noindex/);}
 const robots=await get('/robots.txt');assert.equal(robots.status,200);assert.match(await robots.text(),/Allow: \//);
 const sitemap=await get('/sitemap.xml');assert.equal(sitemap.status,200);assert.doesNotMatch(await sitemap.text(),/<loc>/);
 assert.equal((await get('/missing-page')).status,404);
});
test('public mode rejects missing credentials/domain, invalid origins and unsupported tracking',()=>{
 assert.deepEqual(publicationErrors(site),[]);const publicSite=structuredClone(site);publicSite.publication.mode='public';assert.ok(publicationErrors(publicSite).length>=5);
 publicSite.publication.canonicalOrigin='http://fake.test/?email=private';assert.ok(publicationErrors(publicSite).some(x=>x.includes('Canonical')));
 const tracker=structuredClone(site);tracker.analytics.measurementId='G-EXAMPLE';assert.ok(publicationErrors(tracker).some(x=>x.includes('Analytics')));
});
