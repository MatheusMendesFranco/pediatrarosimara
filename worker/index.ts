import handler from "vinext/server/app-router-entry";
import { isPublic, origin, site } from "../lib/site";
interface Env { ASSETS: {fetch(request:Request):Promise<Response>} }
interface Context {waitUntil(promise:Promise<unknown>):void;passThroughOnException():void}
const securityHeaders = {
  "X-Content-Type-Options":"nosniff",
  "Referrer-Policy":"no-referrer",
  "Permissions-Policy":"camera=(), microphone=(), geolocation=(), payment=()",
  "X-Frame-Options":"DENY",
  // Vinext emits inline hydration data. No third-party JS or connections permitted.
  "Content-Security-Policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'none'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests"
};
const worker={async fetch(request:Request,env:Env,ctx:Context):Promise<Response>{
  const url=new URL(request.url);
  if(isPublic&&origin){
    const canonical=new URL(origin);
    const alternate=site.publication.allowedAlternateHosts as string[];
    if((alternate.includes(url.hostname)||url.hostname===canonical.hostname)&&(url.origin!==origin)){
      return new Response(null,{status:301,headers:{Location:origin+url.pathname+url.search,...securityHeaders}});
    }
  }
  const response=await handler.fetch(request,env,ctx);
  const headers=new Headers(response.headers);
  Object.entries(securityHeaders).forEach(([key,value])=>headers.set(key,value));
  if(url.protocol==='https:') headers.set('Strict-Transport-Security','max-age=31536000');
  if(!isPublic)headers.set('X-Robots-Tag','noindex, nofollow');
  if(url.pathname.startsWith('/assets/'))headers.set('Cache-Control','public, max-age=31536000, immutable');
  else if(url.pathname.endsWith('.js')||url.pathname.endsWith('.svg'))headers.set('Cache-Control','public, max-age=3600, must-revalidate');
  else headers.set('Cache-Control','no-cache');
  return new Response(response.body,{status:response.status,statusText:response.statusText,headers});
}};
export default worker;
