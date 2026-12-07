# Smart Queue Management System - Umucyo SACCO Rwamagana
## Milestone 5: Testing - Test Plan
Course: Software Engineering and User-Centred Design | Team: T6 | Tag: m5

### Team 6
- Janvier Namahoro - Project Manager; Business and Requirements Analyst
- Jeavis Karzuah - UX / UI Designer; Technical Lead
- Eraste Hakizimana - Lead User Researcher; QA and Documentation Lead; Database Administrator

### Prototype Tested
Location: docs/T6-M3_Design/prototype/
Files: index.html, style.css, app.js
Implementation: docs/T6-M4_Implementation/Progress-Report.md
Tested on: Chrome, Windows, Mobile Phone
Date: Dec 2026

### Test Environment
- Browser: Google Chrome
- Device: Laptop + Phone
- Branch: Umucyo SACCO Rwamagana (Test Data)

---

### Test Cases

| ID | Test | Steps | Expected | Result |
| --- | --- | --- | --- | --- |
| TC01 | Customer Normal Ticket | Enter 0788123456, Withdrawal, Priority No, Click GET TICKET | Ticket A-001, "Please wait ~5 min (Tegereza ~5 min)", SMS shown | PASS ✅ |
| TC02 | Customer Priority Ticket | Enter phone, Savings, Priority Elderly, Click GET TICKET | Ticket P-001, goes to front of queue | PASS ✅ |
| TC03 | No Phone Number | Click GET TICKET without phone | Alert "Please enter your phone number! (Shyiramo phone number!)" | PASS ✅ |
| TC04 | Teller CALL NEXT | Teller page, Click CALL NEXT | Now Serving A-001, SMS alert, Counter 2 = Serving A-001 | PASS ✅ |
| TC05 | Teller COMPLETE | After CALL NEXT, Click COMPLETE | Served +1, Now Serving -, Counter Free | PASS ✅ |
| TC06 | Teller NO SHOW | After CALL NEXT, Click NO SHOW | Ticket removed, Next can be called | PASS ✅ |
| TC07 | CALL NEXT Empty Queue | Click CALL NEXT when queue empty | Alert "No one is in the queue! (Nta muntu uri mu murongo!)" | PASS ✅ |
| TC08 | Manager Dashboard | Manager page, check counts | Served, Waiting, Counters correct | PASS ✅ |
| TC09 | Manager Export Report | Click Export Daily Report | Report: Served, Waiting, Avg 32 min, Peak 11-12 | PASS ✅ |
| TC10 | Mobile Responsive | Open on phone 360px | Header, buttons, forms readable, no overflow | PASS ✅ |
| TC11 | Style / CSS Loads | Open index.html | Green header #006400, Orange GET TICKET button | PASS ✅ |
| TC12 | Navigation | Click Customer / Teller / Manager | Only one page shows at a time | PASS ✅ |

### Summary
- Total Tests: 12
- Passed: 12
- Failed: 0
- Pass Rate: 100%

### Bugs Found & Fixed
| Bug | Fix |
| --- | --- |
| Style not loading - style.css in wrong folder | Moved style.css + app.js into same folder as index.html: docs/T6-M3_Design/prototype/ |
| Git add failed - wrong path index.html | Used correct path: git add docs/T6-M3_Design/prototype/ |
| Git add failed - wrong folder T6-M2_Design | Used existing folder: docs/T6-M2_Requirements/README.md |

### User Feedback (M1 Personas)
- Eric (34, businessman): "I can go and do my work, the SMS will call me back (Nshobora kujya gukora akazi, SMS impamagaye ngaruke)" - Liked SMS
- Mama Rose (66, elderly): Priority button clear, large font needed - PASS
- Claudine (31, teller): CALL NEXT in 1 click - Fast, PASS
- Jean Paul (45, manager): Daily Report useful for Head Office - PASS

### What Works Well
1. Ticket in < 1 min
2. Teller CALL NEXT in < 2 sec
3. Priority queue works (P- goes first)
4. Kinyarwanda messages (for local users)
5. Works on phone + laptop

### What To Improve (Future)
1. Real SMS via Africa's Talking (now simulated alert)
2. Real database PostgreSQL (now in-memory array)
3. Login for Teller / Manager
4. USSD for customers without smartphone
5. Kinyarwanda / English language switch

### Conclusion
Prototype meets M1 needs PP1-PP5 and M2 Design. Ready for M6 Defence / Final Presentation.

### Team 6
- Janvier Namahoro
- Jeavis Karzuah
- Eraste Hakizimana
Smart Queue Rwanda V5 - Umucyo SACCO Rwamagana
