import {readFileSync,readdirSync,writeFileSync} from 'node:fs';import {gzipSync} from 'node:zlib';
const {default:worker}=await import('../dist/server/index.js');
const res=await worker.fetch(new Request('https://test.invalid/'),{ASSETS:{fetch:async()=>new Response('',{status:404})}},{waitUntil(){},passThroughOnException(){}});const html=await res.text();
const assets=readdirSync('dist/client/assets').filter(f=>/\.(css|js)$/.test(f)).map(f=>{const bytes=readFileSync('dist/client/assets/'+f);return {file:f,bytes:bytes.length,gzip:gzipSync(bytes).length}});
const colors=[['#ffffff','#286d78'],['#20343b','#faf8f3'],['#50646a','#faf8f3'],['#faf8f3','#205862'],['#5d574c','#e5ded0']];
const lum=h=>{const rgb=h.replace('#','').match(/../g).map(c=>parseInt(c,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return rgb[0]*.2126+rgb[1]*.7152+rgb[2]*.0722};
const contrast=colors.map(([fg,bg])=>({fg,bg,ratio:Number(((Math.max(lum(fg),lum(bg))+.05)/(Math.min(lum(fg),lum(bg))+.05)).toFixed(2))}));
const report={measuredAt:new Date().toISOString(),scope:'Local build bytes and contrast; not Lighthouse or field Core Web Vitals',html:{bytes:Buffer.byteLength(html),gzip:gzipSync(html).length},enhancement:{bytes:readFileSync('public/site.js').length,gzip:gzipSync(readFileSync('public/site.js')).length},assets,contrast};
writeFileSync('docs/BUILD_METRICS.json',JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
