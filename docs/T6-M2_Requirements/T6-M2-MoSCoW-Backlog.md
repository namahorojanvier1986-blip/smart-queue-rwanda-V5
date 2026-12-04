# T6-M2 - MoSCoW Backlog and Traceability
Project: SQMS - Smart Queue Management System for UMUCYO SACCO
Team: T6 - Team 6

## 8. MoSCoW Backlog

| Priority | Stories | Points | Won't (this course) |
| --- | --- | --- | --- |
| Must - core build, Sessions 4-5 | US-01 to US-08 | 30 | Core-banking integration, appointment booking, native mobile app, payments, multi-branch analytics, customer feedback, counter-to-counter transfer |
| Should | US-09, US-10, US-11, US-12 | 14 |  |
| Could | US-13, US-14 | 5 |  |
| Total | 14 stories | 49 | Must = ~61% of effort; board: [Jira/Trello link to add] |

**Rule per PDF Guide:**
- Must = Must work for demo or project fails
- Should = Important but can be manual workaround
- Could = Nice to have if time remains
- Won't = Explicitly out of scope this course - listed above

## Jira / Trello Board
- Board Link: [PASTE YOUR JIRA/TRELLO LINK HERE]
- Screenshot: See `T6-M2-Board-Screenshot.png` in this folder

## Traceability Matrix (pain point -> requirement -> story -> planned test)

| Pain Point (M1) | Requirement (FR / NFR) | User Story | Planned Test (M5) |
| --- | --- | --- | --- |
| Long queues, no visibility of wait time | FR-01: Customer takes ticket with queue number and estimated wait | US-01: As a customer, I want to take a ticket so I get my place in queue | TC-01: Ticket generation shows correct number + wait time |
| Customers don't know which counter to go to | FR-02: System displays service categories and directs to correct counter | US-02: As a customer, I want to select service so I go to right counter | TC-02: Selecting service assigns correct counter |
| Staff cannot manage queue fairly | FR-03: Staff can call next customer in order | US-03: As a teller, I want to call next customer so queue is fair | TC-03: Call-next follows FIFO order |
| Customers leave and lose place | FR-04: System holds place and notifies when close | US-04: As a customer, I want SMS/notification when my turn is near | TC-04: Notification sent at 3 people ahead |
| No data for branch manager | FR-05: Dashboard shows live queue, wait time, served count | US-05: As a manager, I want live dashboard so I can open more counters | TC-05: Dashboard updates in real-time |
| Manual ticket paper waste | FR-06: Digital ticket / QR ticket | US-06: As a customer, I want digital ticket so I don't lose paper | TC-06: QR ticket scans correctly |
| No record of service history | FR-07: System logs served, missed, waiting customers | US-07: As a manager, I want daily report so I can improve service | TC-07: Report shows correct counts |
| System must be fast and usable | NFR-01: Response < 2s, NFR-02: Usable on mobile | US-08: As a user, I want fast mobile-friendly system | TC-08: Load test + mobile usability test |
| Staff need to login securely | FR-08: Role-based login for Teller/Admin | US-09: As a teller, I want secure login | TC-09: Wrong password blocked |
| Customers want to know busy hours | FR-09: Show peak hours / branch status | US-10: As a customer, I want to see busy hours | TC-10: Peak hours displayed correctly |
| Admin needs to manage counters/services | FR-10: Admin can add/edit counters and services | US-11: As an admin, I want to manage counters | TC-11: Admin CRUD works |
| Customers miss their turn | FR-11: Missed ticket can be re-queued | US-12: As a customer, I want re-queue if I miss turn | TC-12: Re-queue assigns new number |
| Accessibility for all | NFR-03: Kinyarwanda + English, large text | US-13: As a customer, I want Kinyarwanda language | TC-13: Language switch works |
| System must work offline briefly | NFR-04: Offline ticket fallback | US-14: As a teller, I want offline mode | TC-14: Offline ticket syncs when back online |

## Sources
See `sources.md` in this folder.
