// Access to Cloudflare bindings (D1 `DB`, env vars) using the Astro v6+ API.
// `env` from cloudflare:workers is only populated inside a request context;
// guard access so build-time / non-worker contexts fall back gracefully.
import { env as cfEnv } from 'cloudflare:workers';

export function getEnv() {
  try {
    return cfEnv || {};
  } catch {
    return {};
  }
}
