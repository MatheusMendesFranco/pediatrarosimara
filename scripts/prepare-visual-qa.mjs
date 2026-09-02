// Temporary viewport harness: generated from the built HTML, real CSS and progressive-enhancement script.
// Excluded from delivery. No new production route or dependency.
import {mkdirSync,writeFileSync,readdirSync,copyFileSync} from 'node:fs';
const {default:worker}=await import('../dist/server/index.js');
const response=await worker.fetch(new Request('https://test.invalid/'),{ASSETS:{fetch:async()=>new Response('',{status:404})}},{waitUntil(){},passThroughOnException(){}});
let html=await response.text();
html=html.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/g,(match,attrs)=>attrs.includes('application/ld+json')||attrs.includes('/site.js')?match:'').replace(/<link\b[^>]*rel="(?:modulepreload|preload)"[^>]*>/g,'');
mkdirSync('public/__qa',{recursive:true});
for(const f of readdirSync('dist/client/assets').filter(x=>x.endsWith('.css')))copyFileSync('dist/client/assets/'+f,'public/__qa/'+f);
html=html.replaceAll('/assets/','/__qa/');
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const widths=[320,390,768,1280];
writeFileSync('public/__qa/index.html','<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Verificação de responsividade</title><style>body{font:16px system-ui;background:#ddd;margin:20px}iframe{display:block;height:850px;border:0;background:white}section{margin-bottom:40px}h1{font-size:22px}</style><h1>HTML de produção — verificação por largura</h1>'+widths.map(w=>`<section><h2>${w}px</h2><iframe id="width-${w}" title="Página a ${w}px" width="${w}" srcdoc="${esc(html)}"></iframe></section>`).join('')+'</html>');
console.log('Viewport harness prepared for '+widths.join(', ')+'px');
