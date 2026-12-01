// Smart Queue Rwanda V5 - Team 6 - Umucyo SACCO
let queue = [];
let ticketNum = 0;
let priorityNum = 0;
let served = 0;
let selectedService = "Savings";
let current = null;

function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
    document.getElementById(id).style.display = 'block';
}
function selectService(s) {
    selectedService = s;
    alert("Service: " + s);
}
function takeTicket() {
    let phone = document.getElementById('phone').value;
    let priority = document.getElementById('priority').value;
    if (!phone) { alert("Shyiramo phone number!"); return; }
    let number;
    if (priority !== "No") { priorityNum++; number = "P-" + String(priorityNum).padStart(3, '0'); }
    else { ticketNum++; number = "A-" + String(ticketNum).padStart(3, '0'); }
    let ticket = { number, service: selectedService, phone, priority };
    if (priority !== "No") queue.unshift(ticket);
    else queue.push(ticket);
    document.getElementById('ticketResult').innerHTML =
        `<div class="card"><b>TICKET YAWE: ${number}</b><br>Service: ${selectedService}<br>Uri numero ${queue.length} | Tegereza ~${queue.length * 5} min<br>SMS yoherejwe kuri ${phone} - Umucyo SACCO</div>`;
    updateUI();
}
function callNext() {
    if (queue.length === 0) { alert("Nta muntu uri mu murongo!"); return; }
    current = queue.shift();
    document.getElementById('nowServing').innerText = current.number + " - " + current.service;
    document.getElementById('c2').innerText = "Serving " + current.number;
    alert("SMS: Urahamagazwa, garuka kuri Counter 2 - " + current.number);
    updateUI();
}
function completeTicket() {
    if (!current) { alert("Nta muntu urimo gukorerwa!"); return; }
    served++;
    alert("Murakoze! " + current.number + " yarangije.");
    current = null;
    document.getElementById('nowServing').innerText = "-";
    document.getElementById('c2').innerText = "Free";
    updateUI();
}
function noShow() {
    if (!current) return;
    alert(current.number + " ntabonetse - NO SHOW");
    current = null;
    document.getElementById('nowServing').innerText = "-";
    updateUI();
}
function updateUI() {
    document.getElementById('waitingCount').innerText = queue.length;
    document.getElementById('managerWaiting').innerText = queue.length;
    document.getElementById('servedCount').innerText = served;
    document.getElementById('queueList').innerHTML = queue.map(t => `<li>${t.number} - ${t.service} - ${t.priority} - ${t.phone}</li>`).join('');
}
function exportReport() {
    document.getElementById('report').innerHTML =
        `<div class="card">Daily Report - Umucyo SACCO<br>Served: ${served}<br>Waiting: ${queue.length}<br>Avg Wait: 32 min<br>Peak: 11:00-12:00</div>`;
}