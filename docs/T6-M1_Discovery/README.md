# Smart Queue Management System for Financial Institutions in Rwanda
## Milestone 1: Problem Discovery and User Research
Course: Software Engineering and User-Centred Design | Team: T6 | Tag: m1

### 1. Project Title and Team Roles
Project: Smart Queue Management System (SQMS), a digital solution to reduce waiting time in financial institutions in Rwanda. A customer requests a queue ticket at the branch, receives an SMS with a queue number and estimated waiting time, and is told by SMS when to go to the counter.

| Team member | Role(s) | Main responsibilities |
| --- | --- | --- |
| Janvier Namahoro | Project Manager; Business and Requirements Analyst | Planning, Jira board, GitHub releases, meetings, problem statement, SRS, user stories, traceability |
| Jeavis Karzuah | UX / UI Designer; Technical Lead | Personas, journey maps, prototypes, architecture, competitor technical review |
| Eraste Hakizimana | Lead User Researcher; QA and Documentation Lead; Database Administrator | Interview guide, interviews, affinity mapping, validation, sources.md, quality checks, data model |

### 2. Problem Hypothesis and Problem Statement
#### 2.1 Problem hypothesis
Customers of financial institutions in Rwanda lose a lot of time standing in queues because they cannot see their position or know when they will be served. This was tested through our own interviews (Section 6).

#### 2.2 Problem statement (course template)
| Template line | Our statement |
| --- | --- |
| [User group] who [situation] | Customers of financial institution who visit a branch to deposit, withdraw or apply for a loan and other services. |
| struggle to [task/goal] | use their time well while waiting, see their position, estimate their wait, or leave the hall without losing their turn; vulnerable customers have no clear priority route |
| because [root cause] | tickets are manual or missing, the order of service is unclear, and branches record no queue data |
| This causes [consequence] | Waits of about 45 to 90 minutes at peak times (month-end, salary periods, market days); lost time for customers; stress, disputes and interruptions for staff |
| We know this because [evidence] | Five published sources (E1 to E5) and five interviews in Rwamagana (E6): three clients, one teller and one branch manager |

#### 2.3 Evidence so far
| # | Evidence | Type | Source |
| --- | --- | --- | --- |
| E1 | Members of savings and credit cooperatives said travelling to offices takes long because of queues and called for online and mobile services. | News report | Rwanda Today, 3 April 2022 |
| E2 | A cooperative member in Musanze said manual operations trigger long queues of customers. | News report | The New Times |
| E3 | Study at Banque Populaire du Rwanda, Kimironko branch, over ten peak days: about 128 arrivals per hour against a service rate of about 21; utilisation 1.527; almost 45 customers waiting within first 30 minutes. | Academic queueing study | Icyemezo et al. (2017) |
| E4 | National Bank of Rwanda mystery shopping (189 visits, 514 scenarios): overall customer-service satisfaction 76.3%. | Regulator report | [S4] BNR |
| E5 | In 2019 the Director General of Rwanda Cooperative Agency said Umurenge SACCO members must go to cooperative where they opened account because of limited services. | News report | [S2] The New Times, 29 March 2019 |
| E6 | Five interviews and observation at branches in Rwamagana (5 Nov 2026). | Primary research | Section 6 |

E1 to E5 are secondary evidence, checked on 7 November 2026. Result: All five participants described delays or queue-management difficulty at busy periods and four reported or estimated waits of 45 to 90 minutes.

#### 2.4 Who has this problem?
| Group | How they experience the problem | Role in system |
| --- | --- | --- |
| Customers | Long, unpredictable waits; cannot leave hall without losing place | Primary user |
| Priority customers (elderly, pregnant, persons with disabilities) | Stand for long periods; no clear way to be served earlier without asking | Primary user |
| Tellers / customer service officers | Handle crowds, repeated questions and frustrated customers | Primary user |
| Branch managers | Hear complaints but have no recorded data on peak times or delays | Decision-maker / reports user |

### 3. Stakeholder Map
Miro board: [Add your real Miro link here before submission]
PNG export: T6-M1-StakeholderMap.png

| KEEP SATISFIED (high power, lower interest) | MANAGE CLOSELY (high power, high interest) |
| --- | --- |
| Head office / board, National Bank of Rwanda (regulator), Data protection authority (NCSA) | Customers, Tellers and customer service officers, Branch manager |
| MONITOR (lower power, lower interest) | KEEP INFORMED (lower power, high interest) |
| SMS providers, Competing queue-system vendors | Elderly, pregnant and disabled customers and their representatives, Security, IT support team |

### 4. Competitor Analysis: Three Existing Solutions
Based on public vendor and comparison information, pricing is not confirmed by quotes.
| Criteria | Qmatic | Wavetec | QLess |
| --- | --- | --- | --- |
| Origin | Sweden (founded 1981) | UAE (founded 1987) | USA |
| Core offer | Cloud customer-journey and queue management: appointments, check-in, service, feedback | Enterprise queue management for banks: self-check-in, notifications, appointments, dashboards | Virtual queuing and appointment scheduling so customers wait remotely |
| Does well | Strong integrations, multi-location support, real-time notifications | Banking focus, WhatsApp virtual queue, analytics | Simple remote waiting, reminders, walk-ins plus appointments |
| Fails for our context | Custom enterprise pricing; heavy for small institutions | Custom pricing; hardware-oriented | Subscription in USD; no Kinyarwanda or USSD focus |
| Gap we can fill | Low cost; Kinyarwanda and English; SMS for customers without smartphones; priority queues; Rwanda data-protection rules | Same | Same |

Conclusion: existing products are mature but priced and designed for large enterprises. A lightweight, locally adapted system that works by web based, supports Kinyarwanda and has priority queues remains a gap.

### 5. User Research Plan
Research question: Does the long, unpredictable waiting problem really exist in financial institutions in Rwanda, and who feels it most?
We interviewed five people in person in Rwamagana, with consent. Interviews could be held in Kinyarwanda, English or French; summaries are in English.

| # | Participant type | Where found | What we wanted to learn |
| --- | --- | --- | --- |
| P1 | Regular customer (trader or salaried) | SACCO / bank branch, Rwamagana | Visit frequency, wait time, what they do while waiting |
| P2 | Priority customer (elderly) | Branch waiting area, Rwamagana | Standing, seating, priority, how they know their turn |
| P3 | Customer | Branch waiting area, Rwamagana | Waiting experience, workarounds |
| P4 | Teller / customer service officer | Branch, Rwamagana | Crowd management, disputes, manual tickets |
| P5 | Branch manager | Branch office, Rwamagana | Complaints, data, staffing and reporting needs |

Ethics: each interview began with consent (purpose, about 20 minutes, no right or wrong answers, permission to take notes or record). No names, ID numbers, phone numbers or account details were collected; participants appear only as P1 to P5.

### 6. Interview Summaries (anonymised)
All interviews: 5 Nov 2026, in person, interviewer Team T6.
- P1: 34 years, businessman, regular customer. Wait about 60 min, visits twice a week. Quote: "Some people arrived after me but were served before me."
- P2: 66 years, businesswoman, priority customer (elderly). Stood long, no seat. Quote: "I am old, and I stood for a long time because there was no seat and no one called me earlier."
- P3: 29 years, teacher, regular customer. Wait about 45 min, 3 visits/month. Quote: "When I join the queue, I cannot leave to do another activity because I may lose my place."
- P4: 31 years, teller, 5 years experience. Customers may wait 45-90 min at peak. Quote: "It is difficult to manage the queue manually and concentrate on serving each customer."
- P5: 45 years, branch manager, 8 years experience. Waiting may reach 60-90 min at peak. Quote: "A reliable queue system should help us organise customers and provide information that improves service delivery."

### 7. Affinity Map
Miro board: [Add your real Miro link here]
PNG export: T6-M1-Affinity_Map.png
- Long and unpredictable waiting: Waited 60 min at month-end (P1), Could not estimate wait (P3), Cannot leave queue (P3), Came very early (P2), 45-90 min in busy periods (P4), 60-90 min at peak (P5)
- No seating or priority: Stood long, no seat (P2), No one called me earlier (P2), Had to ask staff (P2)
- Unclear order and disputes: People arrived after me served first (P1), No way to check position (P1), Manual coordination causes confusion (P4)
- Staff workload: Customers complain (P4), Repeated questions interrupt service (P4), Hard to manage queue (P4)
- No queue data: Peak hours hard to identify (P5), Complaints hard to analyse (P5), Staffing relies on experience (P5)

### 8. Five Major Pain Points
| # | Pain point | Affected | Interview quote |
| --- | --- | --- | --- |
| PP1 | Long, unpredictable waiting, especially at month-end; cannot leave queue | Customers, tellers | "When I join the queue, I cannot leave..." (P3) |
| PP2 | Standing long with no seating or priority for vulnerable customers | Priority customers | "I am old, and I stood for a long time..." (P2) |
| PP3 | Unclear service order, customers doubt fairness | Customers, tellers | "Some people arrived after me but were served before me." (P1) |
| PP4 | Staff workload and interruptions when managing queue manually | Tellers | "It is difficult to manage the queue manually..." (P4) |
| PP5 | No queue data for management decisions | Branch manager | "A reliable queue system should help us organise customers..." (P5) |

### 9. User Personas (based only on interview data)
- Persona 1: Eric, 34, businessman, SACCO customer Rwamagana, visits twice/week. Goal: Finish banking quickly. Quote: "Some people arrived after me but were served before me." Based on P1
- Persona 2: Mama Rose, 66, businesswoman, elderly priority customer. Goal: Be served early respectfully. Quote: "I am old, and I stood for a long time..." Based on P2
- Persona 3: Grace, 29, teacher, deposits 3 times/month. Goal: Know wait time, leave and return. Quote: "When I join the queue, I cannot leave..." Based on P3
- Persona 4: Claudine, 31, teller, 5 years experience. Goal: Serve in clear fair order. Quote: "It is difficult to manage the queue manually..." Based on P4
- Persona 5: Jean Paul, 45, branch manager, 8 years experience. Goal: Plan staffing from measured demand. Quote: "A reliable queue system should help us organise customers..." Based on P5

### 10. Proposed Solution Direction
A customer arrives at branch and enters mobile phone number on smart queue device. System gives next sequential queue number and sends SMS with number and estimated waiting time. When turn approaches, another SMS tells customer to go to counter, so customers can run errands and return shortly before turn. Priority queue numbers go to pregnant women, elderly people and persons with disabilities according to institution's policy, tellers get simple screen to call next ticket, and system records queue data so managers can see busy periods.

### Sources
[S1] Rwanda Today. (2022, April 3). Roll out online and mobile services, members tell saccos. https://rwandatoday.africa/rwanda/business/roll-out-online-and-mobile-services-members-tell-saccos-3770450
[S2] The New Times. (2019, March 29). Govt searches for firm to automate SACCO services. https://www.newtimes.co.rw/article/165302/News/govt-searches-for-firm-to-automate-sacco-services/amp
[S3] Icyemezo, H., Mung'atu, J. K., & Ndanguza, D. (2017). Multi-channel queuing modeling on system delivery service: A case study of Banque Populaire du Rwanda Kimironko branch. https://www.ischolar.in/index.php/IJSET/article/view/160911
[S4] National Bank of Rwanda. (n.d.). Mystery shopping report. https://www.bnr.rw/documents/MYSTERY_SHOPPING_REPORT.pdf
[S5] The New Times. (n.d.). Mad rush to reactivate dormant accounts as SACCOs get automated. https://www.newtimes.co.rw/article/7445/news/rwanda/mad-rush-to-reactivate-dormant-accounts-as-saccos-get-automated/amp
[S6] Wavetec. (n.d.). Queue management solutions for banks. https://www.wavetec.com/
[S7] Qmatic. (n.d.). Qmatic Experience Cloud. https://www.qmatic.com
[S8] SourceForge. (n.d.). Qmatic Experience Cloud vs Wavetec Queue Management. https://www.sourceforge.net/software/compare/Qmatic-Experience-Cloud-vs-Wavetec-Queue-Management
[S9] Qminder. (n.d.). Top 5 Qless alternatives. https://www.qminder.com/blog/queue-management/top-5-qless-alternatives-for-a-queuing-system/

### Team 6
- Janvier Namahoro
- Jeavis Karzuah
- Eraste Hakizimana
Smart Queue Rwanda V5