# Smart Queue Management System - Umucyo SACCO Rwamagana
## Milestone 6: Defence - Defence Outline
Course: Software Engineering and User-Centred Design | Team: T6 | Tag: m6

### Team 6
- Janvier Namahoro - Project Manager; Business and Requirements Analyst
- Jeavis Karzuah - UX / UI Designer; Technical Lead
- Eraste Hakizimana - Lead User Researcher; QA and Documentation Lead; Database Administrator

### Defence Info
- Project: Smart Queue Management System - Umucyo SACCO Rwamagana
- Problem: Customers wait 1-3 hours standing, no fairness, no data for manager
- Solution: Take a Ticket, leave, SMS calls you back, Priority for elderly / pregnant / disabled
- Demo: docs/T6-M3_Design/prototype/index.html

---

### 1. Presentation Structure (10 Minutes)

| Time | Who | What |
| --- | --- | --- |
| 0-1 min | Janvier | Introduction: Umucyo SACCO Rwamagana, Problem, Team |
| 1-3 min | Janvier | M1 Discovery: 4 Personas, 5 Pain Points PP1-PP5, Research |
| 3-5 min | Jeavis | M2 Design + M3/M4 Prototype: LIVE Demo - Customer, Teller, Manager |
| 5-7 min | Eraste | M5 Testing: 12 Test Cases, 12 PASS, 100%, Bugs Fixed |
| 7-9 min | All | Impact: Wait 1-3h to ~15 min, Fairness, Manager Data |
| 9-10 min | All | Future: Real SMS, PostgreSQL, USSD, Login + Q&A |

### 2. LIVE Demo Script (Jeavis - 2 Minutes)

**Step 1 - Customer (Eric):**
> "I am Eric, a businessman. I came to SACCO, I do not want to wait 3 hours."
> Enter: 0788123456, Withdrawal, Priority No
> Click: FATA TICKET
> Show: "Ticket A-001, Tegereza ~5 min, SMS will reach you"

**Step 2 - Priority (Mama Rose):**
> "Mama Rose, 66, elderly. She must be served first."
> Enter: phone, Savings, Priority Elderly
> Click: FATA TICKET
> Show: "Ticket P-001, goes to FRONT"

**Step 3 - Teller (Claudine):**
> Click: Teller page
> Click: CALL NEXT
> Show: "Now Serving P-001, SMS alert"
> Click: COMPLETE
> Show: "Served +1, Counter Free"

**Step 4 - Manager (Jean Paul):**
> Click: Manager page
> Show: Served, Waiting, Counters, Daily Report
> Click: Export Daily Report
> Show: "Avg 32 min, Peak 11-12"

### 3. Key Slides / Points To Say

**Slide 1 - Problem:**
- 1-3 hours waiting standing in Umucyo SACCO Rwamagana
- Elderly and pregnant customers stand long
- Teller uses paper, shouts names
- Manager has no data

**Slide 2 - Solution:**
- Take Ticket in < 1 min
- Go do business, SMS calls you back
- Priority P- ticket first
- Manager sees real data

**Slide 3 - Design:**
- Green #006400 = Trust, SACCO
- Orange FATA TICKET button = Action
- Kinyarwanda = Everyone understands
- Mobile first = Works on low internet

**Slide 4 - Results:**
- M5: 12 Tests, 12 PASS, 100%
- Wait: 1-3h to ~15 min (estimated)
- Teller: 1 click CALL NEXT

### 4. Q&A - Questions Examiners Will Ask + Answers

**Q1: Why not an App? Why Web?**
> A: Most SACCO customers have feature phones / low storage. Web works on any phone, no download, works on low internet. Future: USSD.

**Q2: How does SMS work? Is it real?**
> A: In MVP, SMS is a simulated alert (for demo). In production, we will use Africa's Talking API - affordable, works in Rwanda. Code is ready to plug in.

**Q3: Where is data stored?**
> A: MVP uses in-memory array (for demo). Production: PostgreSQL. Queue logic (push, shift, unshift) stays the same.

**Q4: How do you prevent cheating / ensure fairness?**
> A: First come first served, Queue List visible to all, Ticket number cannot be changed, Priority only for Elderly / Pregnant / Disabled with proof at counter.

**Q5: What if customer has no phone?**
> A: Teller can take ticket for them, screen in branch shows Now Serving. Future: USSD *XXX#.

**Q6: What if internet goes down?**
> A: MVP is offline-friendly (HTML/CSS/JS in one folder). Production: local server in branch + sync later.

**Q7: How is this different from Bank Queue?**
> A: Bank queue makes you stay. Ours lets you LEAVE and SMS calls you. Designed for SACCO rural customers who farm / do business.

**Q8: What did each member do?**
> A: Janvier - PM, Requirements, M1. Jeavis - UX/UI, Tech Lead, Code. Eraste - Research, QA, Testing, DB, Docs.

**Q9: What would you improve?**
> A: Real SMS, PostgreSQL, Login, USSD, Kinyarwanda / English switch, Analytics.

**Q10: How did you test?**
> A: M5: 12 Test Cases - Normal, Priority, No Phone, Empty Queue, Complete, No Show, Manager, Mobile, CSS, Navigation. All PASS.

### 5. What To Bring To Defence
- [ ] Laptop charged + Charger
- [ ] Open: docs/T6-M3_Design/prototype/index.html in Chrome
- [ ] Phone for Mobile Demo
- [ ] GitHub link: github.com/namahorojanvier1986-blip/smart-queue-rwanda-V5
- [ ] Printed: M1 Personas, M5 Test Results

### 6. All Milestones DONE
- M1 Discovery: docs/T6-M1_Discovery/README.md - DONE
- M2 Design: docs/T6-M2_Requirements/README.md - DONE
- M3 Prototype: docs/T6-M3_Design/prototype/ - DONE
- M4 Implementation: docs/T6-M4_Implementation/Progress-Report.md - DONE
- M5 Testing: docs/T6-M5_Testing/test-plan.md - DONE
- M6 Defence: docs/T6-M6_Defence/defence-outline.md - DONE (this file)

### Team 6
- Janvier Namahoro
- Jeavis Karzuah
- Eraste Hakizimana
Smart Queue Rwanda V5 - Umucyo SACCO Rwamagana - Thank you!