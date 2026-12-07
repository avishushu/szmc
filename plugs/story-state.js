import * as U from './updates.js';
const UPDATES = U.UPDATES, TTL = U.TTL_DAYS ?? 90, DAY = 864e5;
const KEY = 'updSeen';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
const age = (u, now) => { if (!u.on) return null; const t0 = new Date(now); t0.setHours(0, 0, 0, 0); return Math.round((t0 - new Date(u.on + 'T00:00:00')) / DAY); };   // days since the update date (null = no date, never expires)
export const isLive = (u, now = Date.now()) => { const a = age(u, now); return a === null || a <= TTL; };
export const forRole = role => UPDATES.filter(u => (!u.roles || u.roles.includes(role)) && isLive(u));   // everything a user can still see (replay)
export const unseen = role => { const s = new Set(read()); return forRole(role).filter(u => !s.has(u.id)); };
export const markSeen = ids => { try { localStorage.setItem(KEY, JSON.stringify([...new Set([...read(), ...ids])])); } catch {} };
export const audit = () => {   // for the admin check on the home screen
  const now = Date.now(), row = u => ({ id: u.id, title: u.title || '', on: u.on || null, roles: u.roles || null, demo: !!u.demo, age: age(u, now), left: u.on ? TTL - age(u, now) : null });
  return { ttl: TTL, live: UPDATES.filter(u => isLive(u, now)).map(row), dead: UPDATES.filter(u => !isLive(u, now)).map(row) };
};
  
