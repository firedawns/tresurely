# Steward

Program money for churches and movements. Fast to log, clear to approve.

Steward is a phone-sized ledger for a group such as Jesus Youth Ontario. The treasurer sees the full books. Members only see the bands they were invited to. Each fund has two share links:

- **Donate** records a gift in the giver’s name and marks it tax-deductible in the church’s books.
- **Expense** waits for the treasurer. Money leaves the fund only after approval.

This is a church record, not an official tax receipt.

## Try it

```bash
npm install
npm run dev
```

Open the app and start as the treasurer. Use **People** to switch into a band member, or open a fund and copy its donate or expense link.

Sample books load in the browser and stay on that device. Nothing is sent to a server.

## Stack

React, TanStack Start, Tailwind, Zustand.
