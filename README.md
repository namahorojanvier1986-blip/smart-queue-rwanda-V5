# Smart Queue Management System for Financial Institutions in Rwanda

Digital Queue System for Banks, SACCOs, Microfinance and Insurance in Rwanda.

Customers no longer need to stand in long lines or lose paper tickets. They take a digital ticket, get SMS updates, and come when it's their turn.

## Problem in Financial Institutions in Rwanda

On market day and month-end, many customers come to Banks and SACCOs for savings, withdrawal and loan services.
- Long waiting lines inside branch
- Paper tickets get lost
- Customers don't know their waiting time
- Staff use manual paper system

## Solution

Smart Queue Rwanda replaces paper tickets with digital queue for all financial institutions:

- Customer takes ticket on phone or at counter (USSD / SMS / Web)
- Customer receives SMS: "You are number 12, estimated wait 25 min"
- Customer waits outside, comes when called
- Staff calls next customer from dashboard
- All in Kinyarwanda, works offline when internet is slow

## Features

- Digital ticket - no paper
- SMS / USSD notification
- Live waiting time
- Staff dashboard - call next, pause, complete
- Admin dashboard - daily report, peak hours
- Works for savings, withdrawal, loans, account opening

## For Who?

- Banks - Bank of Kigali, Equity Bank, etc.
- SACCOs - Umurenge SACCOs
- Microfinance Institutions
- Insurance Companies

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Database: MongoDB / SQLite
- SMS: SMS Gateway / USSD

## How to Run

### Backend
```bash
cd backend
npm install
npm run dev