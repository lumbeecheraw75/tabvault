// API root. Empty by default (same-origin /api/...); set VITE_API_BASE when
// TabVault is hosted under a subdirectory, e.g. a shared-hosting demo built
// with `vite build --base=/tabvault-demo/` and VITE_API_BASE=/tabvault-demo.
const API_BASE = ((import.meta.env && import.meta.env.VITE_API_BASE) || '').replace(/\/+$/, '');

export function api(path) {
  const p = path.startsWith('/') ? path : '/' + path;
  return `${API_BASE}/api${p}`
}

// Alias used by components that expect a longer name.
export const apiUrl = api;

// ---- demo / read-only mode -------------------------------------------------
let config = null;

export async function loadConfig() {
  if (config) return config;
  try {
    const res = await fetch(api('/config'));
    config = res.ok ? await res.json() : {};
  } catch (e) {
    config = {};
  }
  return config;
}

export function isReadOnly(cfg) {
  const c = cfg || config || {};
  return Boolean(c.readOnly || c.demo);
}

export function demoMessage(what, cfg) {
  const c = cfg || config || {};
  return c.demoNote || `${what} is disabled in the demo — this library is read-only.`;
}
