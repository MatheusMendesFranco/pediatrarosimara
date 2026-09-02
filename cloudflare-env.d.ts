/** Optional starter D1 integration; no database is provisioned by this site. */
declare module "cloudflare:workers" {
  export const env: Record<string, unknown>;
}
