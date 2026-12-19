// The profile and settings, kept in this browser only.
// The API key goes in sessionStorage (forgotten when the tab closes) unless the
// person ticks "Remember on this device", which uses localStorage.

export const FIELDS = ['name', 'about', 'skills', 'proof', 'rate', 'avoid', 'samples'];
const PROFILE = 'bidwell.profile';
const SETTINGS = 'bidwell.settings';
const KEY = 'bidwell.key';

export function loadProfile(store) {
  try { return { ...Object.fromEntries(FIELDS.map((f) => [f, ''])), ...JSON.parse(store.getItem(PROFILE) || '{}') }; } catch { return Object.fromEntries(FIELDS.map((f) => [f, ''])); }
}

export function saveProfile(store, profile) {
  store.setItem(PROFILE, JSON.stringify(Object.fromEntries(FIELDS.map((f) => [f, String(profile[f] ?? '')]))));
}

export function loadSettings(store) {
  try { return { model: 'claude-opus-5-5', ...JSON.parse(store.getItem(SETTINGS) || '{}') }; } catch { return { model: 'claude-opus-5-5' }; }
}

export function saveSettings(store, settings) {
  store.setItem(SETTINGS, JSON.stringify({ model: settings.model }));
}

/** The key, from this tab first, then this device. */
export function loadKey(session, local) {
  return session.getItem(KEY) || local.getItem(KEY) || '';
}

export function saveKey(session, local, key, remember) {
  const k = String(key || '').trim();
  session.removeItem(KEY);
  local.removeItem(KEY);
  if (!k) return;
  (remember ? local : session).setItem(KEY, k);
}

export const keyRemembered = (local) => Boolean(local.getItem(KEY));

/** Anything that looks like a Claude API key. Only a rough check: Claude has the final word. */
export const looksLikeKey = (k) => /^sk-ant-[A-Za-z0-9_-]{20,}$/.test(String(k || '').trim());

export function forgetEverything(session, local) {
  for (const s of [session, local]) for (const k of [PROFILE, SETTINGS, KEY]) s.removeItem(k);
}
