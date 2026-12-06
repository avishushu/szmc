import { UPDATES } from './updates.js';
const KEY = 'updSeen';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch { return []; } };
export const forRole = role => UPDATES.filter(u => !u.roles || u.roles.includes(role));
export const unseen = role => { const s = new Set(read()); return forRole(role).filter(u => !s.has(u.id)); };
export const markSeen = ids => { try { localStorage.setItem(KEY, JSON.stringify([...new Set([...read(), ...ids])])); } catch {} };
export const markAll = () => markSeen(UPDATES.map(u => u.id));
