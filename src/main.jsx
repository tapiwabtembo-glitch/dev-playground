import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CalendarDays, HeartHandshake, MessageCircle, Plus, Search, UsersRound, WalletCards } from 'lucide-react';
import { buildWhatsAppUrl, checkupMessage, dueCheckups, ministries } from './churchData.js';
import { loadChurchState, saveCollection } from './storage.js';
import './styles.css';

function Stat({ icon: Icon, label, value }) {
  return <section className="stat"><Icon/><span>{label}</span><strong>{value}</strong></section>;
}

function App() {
  const initial = loadChurchState();
  const [members, setMembers] = useState(initial.members);
  const [events, setEvents] = useState(initial.events);
  const [donations, setDonations] = useState(initial.donations);
  const [query, setQuery] = useState('');
  const [memberForm, setMemberForm] = useState({ name: '', phone: '', email: '', ministry: ministries[0], group: '', status: 'Active', lastVisit: '', nextCheckup: '', notes: '' });
  const [eventForm, setEventForm] = useState({ title: '', date: '', time: '', location: '', owner: '' });
  const [donationForm, setDonationForm] = useState({ donor: '', fund: 'Tithe', amount: '', date: '' });

  const filteredMembers = useMemo(() => members.filter(m => `${m.name} ${m.phone} ${m.ministry} ${m.status}`.toLowerCase().includes(query.toLowerCase())), [members, query]);
  const checkups = dueCheckups(members);
  const totalGiving = donations.reduce((sum, gift) => sum + Number(gift.amount || 0), 0);

  function persistMembers(next) { setMembers(next); saveCollection('cms-members', next); }
  function persistEvents(next) { setEvents(next); saveCollection('cms-events', next); }
  function persistDonations(next) { setDonations(next); saveCollection('cms-donations', next); }

  function addMember(event) {
    event.preventDefault();
    if (!memberForm.name || !memberForm.phone) return;
    persistMembers([{ ...memberForm, id: crypto.randomUUID() }, ...members]);
    setMemberForm({ ...memberForm, name: '', phone: '', email: '', group: '', notes: '' });
  }

  function addEvent(event) {
    event.preventDefault();
    if (!eventForm.title || !eventForm.date) return;
    persistEvents([{ ...eventForm, id: crypto.randomUUID() }, ...events]);
    setEventForm({ title: '', date: '', time: '', location: '', owner: '' });
  }

  function addDonation(event) {
    event.preventDefault();
    if (!donationForm.donor || !donationForm.amount) return;
    persistDonations([{ ...donationForm, amount: Number(donationForm.amount), id: crypto.randomUUID() }, ...donations]);
    setDonationForm({ donor: '', fund: 'Tithe', amount: '', date: '' });
  }

  function markContacted(member) {
    const next = members.map(m => m.id === member.id ? { ...m, status: 'Contacted', nextCheckup: '' } : m);
    persistMembers(next);
  }

  return <main>
    <header className="hero"><div><p>ChurchFlow CMS</p><h1>Church management with WhatsApp care checkups</h1><span>Track members, groups, ministries, events, donations, pastoral care notes, and one-click WhatsApp follow-ups.</span></div></header>
    <div className="stats"><Stat icon={UsersRound} label="Members" value={members.length}/><Stat icon={HeartHandshake} label="Due checkups" value={checkups.length}/><Stat icon={CalendarDays} label="Events" value={events.length}/><Stat icon={WalletCards} label="Giving" value={`$${totalGiving.toLocaleString()}`}/></div>

    <section className="panel"><h2><MessageCircle/> WhatsApp checkup queue</h2><p>Open WhatsApp with a prepared pastoral care message, then mark the member as contacted.</p><div className="cards">{checkups.map(member => <article className="card" key={member.id}><strong>{member.name}</strong><span>{member.phone} · {member.group || 'No group'}</span><p>{member.notes}</p><div className="actions"><a className="button" href={buildWhatsAppUrl(member, checkupMessage(member))} target="_blank">Start WhatsApp</a><button onClick={() => markContacted(member)}>Mark contacted</button></div></article>)}{!checkups.length && <p className="empty">No checkups are due today.</p>}</div></section>

    <section className="grid"><form className="panel" onSubmit={addMember}><h2><Plus/> Add member</h2><input placeholder="Full name" value={memberForm.name} onChange={e=>setMemberForm({...memberForm,name:e.target.value})}/><input placeholder="WhatsApp phone e.g. +15551234567" value={memberForm.phone} onChange={e=>setMemberForm({...memberForm,phone:e.target.value})}/><input placeholder="Email" value={memberForm.email} onChange={e=>setMemberForm({...memberForm,email:e.target.value})}/><select value={memberForm.ministry} onChange={e=>setMemberForm({...memberForm,ministry:e.target.value})}>{ministries.map(m=><option key={m}>{m}</option>)}</select><input placeholder="Small group" value={memberForm.group} onChange={e=>setMemberForm({...memberForm,group:e.target.value})}/><label>Last visit<input type="date" value={memberForm.lastVisit} onChange={e=>setMemberForm({...memberForm,lastVisit:e.target.value})}/></label><label>Next checkup<input type="date" value={memberForm.nextCheckup} onChange={e=>setMemberForm({...memberForm,nextCheckup:e.target.value})}/></label><textarea placeholder="Care notes" value={memberForm.notes} onChange={e=>setMemberForm({...memberForm,notes:e.target.value})}/><button>Add member</button></form>
    <div className="panel"><h2><Search/> Member directory</h2><input placeholder="Search members" value={query} onChange={e=>setQuery(e.target.value)}/><div className="table">{filteredMembers.map(m=><div className="row" key={m.id}><b>{m.name}</b><span>{m.ministry}</span><span>{m.status}</span><a href={buildWhatsAppUrl(m, checkupMessage(m))} target="_blank">WhatsApp</a></div>)}</div></div></section>

    <section className="grid"><form className="panel" onSubmit={addEvent}><h2>Events</h2><input placeholder="Event title" value={eventForm.title} onChange={e=>setEventForm({...eventForm,title:e.target.value})}/><input type="date" value={eventForm.date} onChange={e=>setEventForm({...eventForm,date:e.target.value})}/><input type="time" value={eventForm.time} onChange={e=>setEventForm({...eventForm,time:e.target.value})}/><input placeholder="Location" value={eventForm.location} onChange={e=>setEventForm({...eventForm,location:e.target.value})}/><input placeholder="Owner/ministry" value={eventForm.owner} onChange={e=>setEventForm({...eventForm,owner:e.target.value})}/><button>Add event</button><div className="list">{events.map(e=><p key={e.id}><b>{e.title}</b> — {e.date} {e.time} at {e.location}</p>)}</div></form>
    <form className="panel" onSubmit={addDonation}><h2>Giving records</h2><input placeholder="Donor" value={donationForm.donor} onChange={e=>setDonationForm({...donationForm,donor:e.target.value})}/><select value={donationForm.fund} onChange={e=>setDonationForm({...donationForm,fund:e.target.value})}><option>Tithe</option><option>Offering</option><option>Missions</option><option>Building Fund</option></select><input type="number" min="0" step="0.01" placeholder="Amount" value={donationForm.amount} onChange={e=>setDonationForm({...donationForm,amount:e.target.value})}/><input type="date" value={donationForm.date} onChange={e=>setDonationForm({...donationForm,date:e.target.value})}/><button>Add giving</button><div className="list">{donations.map(d=><p key={d.id}><b>${Number(d.amount).toLocaleString()}</b> — {d.donor} · {d.fund}</p>)}</div></form></section>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
