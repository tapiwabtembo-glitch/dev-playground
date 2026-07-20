export const ministries = ['Worship', 'Hospitality', 'Youth', 'Children', 'Outreach', 'Care Team', 'Media'];

export const seedMembers = [
  { id: 'm-1', name: 'Amara Johnson', phone: '+15550101010', email: 'amara@example.com', ministry: 'Worship', group: 'Northside', status: 'Active', lastVisit: '2026-07-12', nextCheckup: '2026-07-22', notes: 'Prefers evening check-ins.' },
  { id: 'm-2', name: 'Daniel Mensah', phone: '+15550101011', email: 'daniel@example.com', ministry: 'Youth', group: 'Downtown', status: 'Needs follow-up', lastVisit: '2026-06-28', nextCheckup: '2026-07-20', notes: 'Asked for prayer about work.' },
  { id: 'm-3', name: 'Grace Williams', phone: '+15550101012', email: 'grace@example.com', ministry: 'Hospitality', group: 'East End', status: 'Active', lastVisit: '2026-07-19', nextCheckup: '2026-08-02', notes: 'New volunteer mentor.' },
];

export const seedEvents = [
  { id: 'e-1', title: 'Sunday Celebration', date: '2026-07-26', time: '10:00', location: 'Main Sanctuary', owner: 'Pastor Team' },
  { id: 'e-2', title: 'Youth Hangout', date: '2026-07-24', time: '18:30', location: 'Community Hall', owner: 'Youth Ministry' },
];

export const seedDonations = [
  { id: 'd-1', donor: 'Amara Johnson', fund: 'Tithe', amount: 150, date: '2026-07-12' },
  { id: 'd-2', donor: 'Anonymous', fund: 'Missions', amount: 75, date: '2026-07-15' },
];

export function normalizePhone(phone) {
  return String(phone || '').replace(/[^0-9]/g, '');
}

export function buildWhatsAppUrl(member, message) {
  const phone = normalizePhone(member.phone);
  const text = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${text}`;
}

export function checkupMessage(member, churchName = 'Grace Community Church') {
  return `Hello ${member.name}, this is ${churchName}. We are checking in to see how you are doing, pray with you, and learn if you need any support this week.`;
}

export function dueCheckups(members, today = new Date().toISOString().slice(0, 10)) {
  return members.filter(member => member.nextCheckup && member.nextCheckup <= today);
}
