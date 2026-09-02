export const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "no-referrer",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "X-Frame-Options": "DENY",
  "Strict-Transport-Security": "max-age=31536000",
  // React hydration and the existing inline styles require these two allowances.
  "Content-Security-Policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'none'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests",
};

export function canonicalRedirect(requestUrl, host, forwardedProtocol, publication) {
  if (publication.mode !== "public" || !publication.canonicalOrigin) return null;
  const canonical = new URL(publication.canonicalOrigin);
  const url = new URL(requestUrl);
  let requested;
  try { requested = new URL(`http://${host || url.host}`); } catch { return null; }
  const allowed = [canonical.hostname, ...publication.allowedAlternateHosts];
  if (!allowed.includes(requested.hostname)) return null;
  // Hostinger terminates TLS at its reverse proxy. Never trust X-Forwarded-Host.
  const protocol = ["https", "http"].includes(forwardedProtocol) ? `${forwardedProtocol}:` : url.protocol;
  if (`${protocol}//${requested.host}` === canonical.origin) return null;
  return `${canonical.origin}${url.pathname}${url.search}`;
}
