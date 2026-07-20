import test from 'node:test';
import assert from 'node:assert/strict';
import { buildWhatsAppUrl, checkupMessage, dueCheckups, normalizePhone } from './churchData.js';

test('normalizes phone numbers for WhatsApp links', () => {
  assert.equal(normalizePhone('+1 (555) 123-4567'), '15551234567');
});

test('builds encoded WhatsApp checkup URLs', () => {
  const member = { name: 'Ada', phone: '+1 555 123 4567' };
  const url = buildWhatsAppUrl(member, checkupMessage(member));
  assert.match(url, /^https:\/\/wa\.me\/15551234567\?text=/);
  assert.match(decodeURIComponent(url), /Hello Ada/);
});

test('finds members whose checkups are due', () => {
  const members = [{ nextCheckup: '2026-07-19' }, { nextCheckup: '2026-07-21' }, { nextCheckup: '' }];
  assert.equal(dueCheckups(members, '2026-07-20').length, 1);
});
