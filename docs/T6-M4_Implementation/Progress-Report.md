# Smart Queue Management System - Umucyo SACCO Rwamagana
## Milestone 4: Implementation - Progress Report
Course: Software Engineering and User-Centred Design | Team: T6 | Tag: m4

> **🚀 Live Demo:** Open `docs/T6-M3_Design/prototype/index.html` in your browser
> **How to test in 30 seconds:** Enter `0788123456` > Choose `Withdrawal` > Click `FATA TICKET` > Go to Teller page > Click `CALL NEXT`

---

### Team 6
- Janvier Namahoro - Project Manager; Business and Requirements Analyst
- Jeavis Karzuah - UX / UI Designer; Technical Lead
- Eraste Hakizimana - Lead User Researcher; QA and Documentation Lead; Database Administrator

### What We Implemented
Based on M2 Design, we built working prototype in M3, now implemented fully in M4.

Prototype: docs/T6-M3_Design/prototype/
Implementation: docs/T6-M4_Implementation/

### Files Implemented
| File | What It Does |
| --- | --- |
| index.html | 3 Pages: Customer (Fata Ticket), Teller (Claudine), Manager (Jean Paul) |
| style.css | Green header #006400, Orange FATA TICKET button, Cards, Mobile responsive |
| app.js | Queue logic: Normal A-001, Priority P-001, CALL NEXT, COMPLETE, NO SHOW |

### Features Implemented (From M1 PP1-PP5)
1. PP1 Long Wait: Customer takes ticket, leaves, SMS alerts - DONE
2. PP2 Priority: Elderly / Pregnant / Disabled -> P- ticket goes first - DONE
3. PP3 Fairness: First come first served, Queue List visible - DONE
4. PP4 Teller Work: CALL NEXT in 1 click, COMPLETE, NO SHOW - DONE
5. PP5 Manager Data: Served count, Waiting count, Daily Report, Counters - DONE

### How To Run
1. Open folder docs/T6-M3_Design/prototype/
2. Double-click index.html
3. Test: Enter 0788123456 > Withdrawal > FATA TICKET > Go to Teller > CALL NEXT

### Code Logic - app.js
- queue = [] array holds tickets
- takeTicket(): Creates A-001 or P-001, Priority unshift (front), Normal push (back)
- callNext(): shift() first ticket, shows Now Serving, SMS alert
- completeTicket(): served++, clears current, Counter Free
- noShow(): removes current, next can be called
- updateUI(): Updates Waiting, Served, Queue List
- exportReport(): Shows Daily Report

### Tech Stack
- Frontend: HTML, CSS, JavaScript (no framework - fast on low internet)
- Storage: In-memory (for MVP) - Next: PostgreSQL
- SMS: Simulated alert (Next: Africa's Talking API)
- Hosting: GitHub

### Progress Status
- M1 Discovery: DONE ✅
- M2 Design: DONE ✅
- M3 Prototype: DONE ✅
- M4 Implementation: DONE ✅
- M5 Testing: NEXT
- M6 Defence: NEXT

### Team 6
- Janvier Namahoro
- Jeavis Karzuah
- Eraste Hakizimana
Smart Queue Rwanda V5 - Umucyo SACCO Rwamagana
