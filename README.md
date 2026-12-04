# Smart Queue Management System for Financial Institutions in Rwanda

![Architecture](docs/images/architecture.png)

![Screenshot](docs/images/screenshot.png)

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

##  Project Structure

This is how the Smart Queue Rwanda project is organised:

```text
smart-queue-rwanda-V5/
|-- README.md - project summary, team, how to run
|-- Dockerfile - production build
|-- .dockerignore
|-- .env.example - example environment variables
|-- .gitignore
|
|-- docs/
|   |-- T6-M1_Discovery/ - problem statement, interviews, personas
|   |-- T6-M2_Requirements/ - SRS, user stories, use case diagram
|   |-- T6-M3_Design/ - architecture, ER, UML, prototype link
|   |-- T6-M4_Implementation/ - progress report
|   |-- T6-M5_Testing/ - test plan, results, usability report
|   |-- T6-M6_Defence/ - slides, demo video
|   |-- T6-Research/ - sources.md, competitor analysis
|   |-- diagrams/ - all 16 figures from final report
|   |-- screenshots/ - UI screenshots
|   |-- ai-use-log.md - how AI tools were used
|
|-- src/
|   |-- frontend/ - React app (Customer, Display, Teller pages)
|   |-- backend/ - Express API (app.js)
|
|-- tests/ - automated tests
