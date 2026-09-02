import test from "node:test";
import assert from "node:assert/strict";
import { canonicalRedirect } from "../lib/http-policy.mjs";

const publication = { mode: "public", canonicalOrigin: "https://clinic.example", allowedAlternateHosts: ["www.clinic.example"] };
test("canonical redirect preserves path and query and avoids a TLS proxy loop", () => {
  assert.equal(canonicalRedirect("http://localhost/contato?utm_source=google", "www.clinic.example", "https", publication), "https://clinic.example/contato?utm_source=google");
  assert.equal(canonicalRedirect("http://localhost/contato", "clinic.example", "https", publication), null);
  assert.equal(canonicalRedirect("http://localhost/", "clinic.example", "http", publication), "https://clinic.example/");
});
test("preview and unknown hosts cannot activate canonical redirects", () => {
  assert.equal(canonicalRedirect("http://localhost/", "untrusted.example", "https", publication), null);
  assert.equal(canonicalRedirect("http://localhost/", "www.clinic.example", "https", { ...publication, mode: "preview" }), null);
  assert.equal(canonicalRedirect("http://localhost//untrusted.example/path", "www.clinic.example", "https", publication), "https://clinic.example//untrusted.example/path");
});
