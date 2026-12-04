# Steward

Parish treasury for a church community. Fast to log, clear to approve, and it does not move money.

Steward is a phone-sized demo for a parish such as St. Brigid in Toronto. Sample books live in the browser. Nothing is sent to a server, and there is no real sign-in provider.

## Demo sign-in

Open the app and pick a role, then a person:

- **Member** submits an expense and registers for events.
- **Fund approver** signs the step they are named on, or the backup step. They cannot sign their own claim.
- **Treasurer** gives final approval, sees fund balances, and prints or exports the weekly report. Payment is recorded as paid outside the app.
- **Admin** sets people, roles, and each fund’s approver, backup, and up to two extra levels before the treasurer.

On More, switch between the dashboard and a simple home, or read how to add Steward to an iPhone or Android home screen.

## Money

Approved claims are marked **Approved — paid outside the app**. The treasurer can add a paid note (date and method). Reimbursement, Interac e-Transfer, cheques, and a member wallet are marked coming later. Official CRA donation receipts are marked coming later too. A gift can still be recorded as tax-deductible in the parish books.

## Try it

```bash
npm install
npm run dev
```

Sample data loads in the browser and stays on that device.
