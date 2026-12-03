# Smart Queue Management System for Financial Institutions in Rwanda
## Milestone 2: Requirements - SRS, User Stories, MoSCoW & Traceability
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

### 1. Scope Statement
**In Scope:**
- Digital ticket taking via Kiosk / Web / USSD
- SMS notifications in Kinyarwanda
- Teller Call-Next, Start, Complete, No-Show
- Priority queue for Elderly / Pregnant / Disabled
- Manager live dashboard + daily report

**Out of Scope (Won't - This Course):**
- Core-banking integration, appointment booking, native mobile app, payments, multi-branch analytics, customer feedback, counter-to-counter transfer

### 2. Deliverables in This Folder

| # | File | PDF Requirement |
| --- | --- | --- |
| 1 | T6-M2-SRS.pdf | SRS document - Scope, FR, NFR, Use Cases |
| 2 | user-stories.md | 14 User Stories with acceptance criteria |
| 3 | T6-M2-MoSCoW-Backlog.md | MoSCoW-prioritised backlog - 49 points |
| 4 | T6-M2-Traceability-Matrix.md | Traceability: Pain Point -> Requirement -> Story -> Test |
| 5 | User_case_diagram.png | Use Case Diagram - PNG |
| 6 | T6-M2-Use-Case-Diagram.drawio | Use Case Diagram - Editable source |
| 7 | T6-M2-User-Validation-Notes.md | Validation notes from 2 users |
| 8 | sources.md | 3+ sources |
| 9 | team.md | Team roles |

### 3. Functional Requirements Summary
- FR-01: Customer takes ticket with queue number and estimated wait
- FR-02: System displays service categories and directs to correct counter
- FR-03: Staff can call next customer in FIFO order
- FR-04: System notifies customer when turn is near via SMS
- FR-05: Manager dashboard shows live queue, wait time, served count
- FR-06: Digital ticket / QR ticket with SMS backup
- FR-07: System logs served, missed, waiting customers
- FR-08: Role-based login for Teller / Admin
- FR-09: Show peak hours / branch status
- FR-10: Admin can add/edit counters and services
- FR-11: Missed ticket can be re-queued
- Full details: See T6-M2-SRS.pdf

### 4. Non-Functional Requirements Summary
- NFR-01: Response < 2s
- NFR-02: Usable on mobile, Kiosk and Web
- NFR-03: Kinyarwanda + English, large text
- NFR-04: Offline ticket fallback
- Full details: See T6-M2-SRS.pdf

### 5. MoSCoW Summary
- Must (US-01 to US-08): 30 points - Core build, Sessions 4-5
- Should (US-09 to US-12): 14 points
- Could (US-13 to US-14): 5 points
- Total: 14 stories, 49 points
- Must = ~61% of effort

### 6. Jira / Trello Board
- Board Link: **Jira Board:** https://namahorojanvier1986-1796324950988.atlassian.net/jira/software/projects/KAN/boards/2
- Screenshot: [ADD SCREENSHOT FILE NAME HERE - e.g. T6-M2-Board-Screenshot.png]

### 7. User Validation
- Validated with 2 users: 1 Customer + 1 Teller
- Both validated Must stories US-01 to US-08
- Details: See T6-M2-User-Validation-Notes.md

### 8. Sources
- See sources.md
