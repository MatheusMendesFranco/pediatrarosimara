import test from 'node:test';import assert from 'node:assert/strict';import vm from 'node:vm';import {readFileSync} from 'node:fs';
const code=readFileSync(new URL('../public/site.js',import.meta.url),'utf8');
test('events never include URL queries, link text or personal data; click is not submission',()=>{
 const handlers={};const emitted=[];const document={querySelector:()=>null,getElementById:()=>null,addEventListener:(name,fn)=>{handlers[name]=fn;}};
 const sandbox={document,window:{dispatchEvent:e=>emitted.push(e.detail)},location:{pathname:'/',search:'?email=private@example.test'},matchMedia:()=>({matches:true}),CustomEvent:class{constructor(name,options){this.detail=options.detail;}}};
 vm.runInNewContext(code,sandbox);
 handlers.click({target:{closest:()=>({dataset:{analyticsEvent:'cta_whatsapp',context:'hero'},href:'https://wa.me/private',textContent:'private name'})}});
 assert.equal(emitted.length,2);assert.equal(emitted[0].event,'cta_whatsapp');assert.equal(emitted[1].event,'appointment_start');assert.equal(JSON.stringify(emitted).includes('private'),false);
 assert.deepEqual(Object.keys(emitted[0]),['event','page_path','context']);
 handlers.click({target:{closest:()=>({dataset:{analyticsEvent:'appointment_submit',context:'private'}})}});assert.equal(emitted.length,2);
 sandbox.location.pathname='/private-person';handlers.click({target:{closest:()=>({dataset:{analyticsEvent:'click_phone',context:'private'}})}});assert.equal(emitted[2].page_path,'/');assert.equal(emitted[2].context,'contact');
});
test('reduced motion does not start reveal observers; content is never hidden before enhancement',()=>{
 let observers=0;const sandbox={document:{querySelector:()=>null,getElementById:()=>null,addEventListener(){}},window:{IntersectionObserver:true},matchMedia:()=>({matches:true}),IntersectionObserver:class{constructor(){observers++;}}};
 vm.runInNewContext(code,sandbox);assert.equal(observers,0);
 const css=readFileSync(new URL('../app/globals.css',import.meta.url),'utf8');assert.match(css,/@media\(prefers-reduced-motion:reduce\)/);assert.match(css,/animation:none!important/);assert.doesNotMatch(css,/\[data-reveal\]\s*\{[^}]*opacity:\s*0/);
});
