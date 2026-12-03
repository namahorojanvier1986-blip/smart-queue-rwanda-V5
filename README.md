# Smart Queue Management System for Financial Institutions in Rwanda

Digital Queue System for Banks, SACCOs, Microfinance and Insurance in Rwanda.

Customers no longer need to stand in long lines or lose paper tickets. They take a digital ticket, get live updates, and come when it's their turn.

Live Demo Branch: **Umucyo Sacco, Rwamagana**

## Problem in Financial Institutions in Rwanda

On market day and month-end, many customers come to Banks and SACCOs for savings, withdrawal and loan services.

- Long waiting lines inside branch
- Paper tickets get lost
- Customers don't know their waiting time
- Staff use manual paper system
- No data on peak hours, waiting time, or staff performance

## Solution

Smart Queue Rwanda replaces paper tickets with a digital queue for all financial institutions:

- Customer takes ticket on phone or at counter (Web)
- Customer sees live position: "You are number 12, estimated wait 25 min"
- Customer waits outside, comes when called
- Staff calls next customer from dashboard
- Display Board shows who is being served now
- All data saved in database for reports

## Features - What Works Now

- Digital ticket - no paper
- Live waiting time + position in queue
- Customer page - choose service, get ticket
- Display Board - "Now Serving" screen for banking hall
- Staff / Teller dashboard - Call Next, Complete, Recall, Waiting List
- Admin - Services, counters, live stats
- Real-time auto-refresh - no page reload needed
- Works for savings, withdrawal, loans, account opening, customer care

## Future Work

- SMS / USSD notification - "You are number 12, come in 25 min"
- Kinyarwanda language version
- Offline mode when internet is slow
- Daily reports - peak hours, average waiting time
- WhatsApp notification

## For Who?

- Banks - Bank of Kigali, Equity Bank, etc.
- SACCOs - Umurenge SACCOs, Umucyo Sacco
- Microfinance Institutions
- Insurance Companies

## Tech Stack

- Frontend: React + Vite, Tailwind CSS
- Backend: Node.js + Express
- Database: PostgreSQL (Neon)
- Tools: Git, GitHub, VS Code

## Project Structure

smart-queue-rwanda-V5/
├── frontend/ - React app
│   ├── src/
│   │   ├── pages/ - Customer, Display, Teller pages
│   │   └── api.js - API connection
│   └── package.json
├── backend/ - Express API
│   ├── src/
│   │   └── app.js - API routes
│   └── package.json
├── README.md
└── .gitignore

## How to Run

### 1. Backend

cd backend
npm install
npm run dev

### 2. Frontend

cd frontend
npm install
npm run dev

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | /api/services | List services + waiting count + ETA |
| POST | /api/tickets | Create a new ticket |
| GET | /api/tickets?service_id=1 | List tickets for a service |
| PATCH | /api/tickets/:id/call | Call next ticket |
| PATCH | /api/tickets/:id/complete | Complete ticket |
| GET | /api/tickets/now-serving | Get currently serving tickets |

## Demo Flow - For Lecturer

1. Open http://localhost:5173 - Take a ticket for Cash Deposit
2. Open http://localhost:5173/display - See "Now Serving"
3. Open http://localhost:5173/teller - Click "Call Next"

## Services in Demo - Umucyo Sacco, Rwamagana

- Cash Deposit
- Cash Withdrawal
- Account Opening
- Loans & Credit
- Customer Care

## Team - Team 6

- Eraste Hakiziman - M06109/2026 - Frontend / Documentation & Testing
- Jeavis Karzuah - M05499/2026 - Frontend Developer
- Janvier Namahoro - M04845/2025 - Team Leader / Backend & Integration

University: University of Lay Adventists of Kigali / Rwamagana Campus
Course: Software Engineering and User Centered Design
Lecturer: Mr. MUGIRANEZA HIMBAZA Yves
Year: 2026