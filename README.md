# ChurchFlow CMS

A browser-based church management system for member care, ministries, events, giving records, and WhatsApp checkups.

## Features

- Member directory with search, ministry assignment, small groups, care notes, last visit, and next checkup dates.
- Pastoral care queue that lists members whose checkup date is due.
- One-click WhatsApp integration using `wa.me` links with a prepared checkup message.
- Event planning for services, youth meetings, outreach, and ministry activities.
- Giving records by donor, fund, amount, and date with dashboard totals.
- Local persistence with browser `localStorage`, so the app works without a backend during demos.

## Run locally

```bash
npm install
npm start
```

## Test

```bash
npm test
```

## WhatsApp setup

The current integration opens WhatsApp or WhatsApp Web with a pre-filled message. For automated sending, connect the same member and checkup data to the WhatsApp Business Cloud API or a provider such as Twilio, then send approved template messages from a secure backend.
