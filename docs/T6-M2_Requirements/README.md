# Smart Queue Management System for Financial Institutions in Rwanda
## Milestone 2: Design - Wireframes, User Flows & Database
Course: Software Engineering and User-Centred Design | Team: T6 | Tag: m2

### Team 6
- Janvier Namahoro - Project Manager; Business and Requirements Analyst
- Jeavis Karzuah - UX / UI Designer; Technical Lead
- Eraste Hakizimana - Lead User Researcher; QA and Documentation Lead; Database Administrator

### Based on M1 Findings
From M1 Discovery (5 interviews Rwamagana, 5 Nov 2026):
- PP1: Long unpredictable waiting 45-90 min, cannot leave queue
- PP2: No priority for elderly / pregnant / disabled
- PP3: Unclear order, fairness doubt
- PP4: Teller manual work, interruptions
- PP5: No queue data for manager
Personas: Eric (34, businessman), Mama Rose (66, elderly), Grace (29, teacher), Claudine (31, teller), Jean Paul (45, manager)

---

### 1. Design Principles
1. Simple - Teller clicks NEXT in 2 seconds
2. Kinyarwanda first - SMS + Screen in Kinyarwanda, English option
3. Works without smartphone - SMS + USSD + Counter ticket
4. Fair - First come first served, Priority queue separate
5. No lost ticket - Digital ticket, SMS backup

### 2. User Flows

#### 2.1 Customer Flow - Takes Ticket
1. Customer arrives at Umucyo SACCO / Branch
2. Enters phone number on Kiosk / Web / USSD
3. Chooses service: Savings / Withdrawal / Loan / Account Opening
4. Chooses: Normal OR Priority (Elderly / Pregnant / Disabled)
5. System gives Ticket: e.g. A-012
6. SMS sent: "Muraho, ticket yawe ni A-012, uri numero 5, tegereza iminota 25 - Umucyo SACCO"
7. Customer leaves, does errands
8. SMS when near: "Urahamagazwa vuba, garuka kuri counter 2 - Umucyo SACCO"
9. Customer goes to counter, served
10. SMS after: "Murakoze gukoresha Umucyo SACCO"

#### 2.2 Teller Flow - Claudine
1. Login as Teller
2. Sees Dashboard: Waiting: 12, Serving: A-010, Next: A-011
3. Clicks NEXT -> System calls A-011, SMS sent to customer
4. Customer arrives, Clicks START SERVING
5. After service, Clicks COMPLETE -> Next customer auto-called
6. If customer absent: Clicks NO SHOW -> Next called

#### 2.3 Manager Flow - Jean Paul
1. Login as Manager
2. Sees Live View: All counters, queues, waiting time
3. Sees Daily Report: Served today: 85, Avg wait: 32 min, Peak: 11:00-12:00
4. Exports report for Head Office

### 3. Wireframes - Description

#### Screen 1: Welcome / Take Ticket (Customer)