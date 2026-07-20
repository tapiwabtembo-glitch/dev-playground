import { seedDonations, seedEvents, seedMembers } from './churchData.js';

const memoryStore = new Map();

function safeStorage() {
  try {
    if (typeof localStorage !== 'undefined') return localStorage;
  } catch {}
  return {
    getItem: key => memoryStore.get(key) ?? null,
    setItem: (key, value) => memoryStore.set(key, value),
  };
}

export function loadCollection(key, fallback) {
  const raw = safeStorage().getItem(key);
  if (!raw) return fallback;
  try { return JSON.parse(raw); } catch { return fallback; }
}

export function saveCollection(key, value) {
  safeStorage().setItem(key, JSON.stringify(value));
}

export function loadChurchState() {
  return {
    members: loadCollection('cms-members', seedMembers),
    events: loadCollection('cms-events', seedEvents),
    donations: loadCollection('cms-donations', seedDonations),
  };
}
