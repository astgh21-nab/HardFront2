import './style.css';
import { fetchIssues } from './api.js';

// DOM elements
const table = document.getElementById("issuesTable");
const queueTitle = document.getElementById("queueTitle");
const spaceSelect = document.getElementById("spaceSelect"); // Եթե ունես select dropdown space-երի համար

// Assignees
const assignees = [
  "Unassigned","John Smith","Emma Johnson","Michael Brown","Sophia Williams",
  "Daniel Miller","Olivia Davis","James Wilson","Emily Taylor","David Anderson"
];

// --- 1. Current space from URL ---
const params = new URLSearchParams(window.location.search);
let currentSpace = params.get("space") || "it";

// --- 2. Status class function ---
function getStatusClass(status) {
  switch(status) {
    case "Waiting for Line Manager": return "status-waiting-lm";
    case "Waiting for InfoSec": return "status-waiting-is";
    case "Open": return "status-open";
    case "In Progress": return "status-progress";
    case "Done": return "status-done";
    default: return "";
  }
}

// --- 3. Space ID to Name ---
function getSpaceName(spaceId){
  switch(spaceId){
    case 'it': return 'IT Service Desk';
    case 'incident': return 'Incident Management';
    case 'maintenance': return 'Maintenance Service Desk';
    case 'crm': return 'CRM Service Desk';
    case 'database': return 'Database Administration Service Desk';
    default: return '';
  }
}

// --- 4. Render table function ---
async function render(filter="all") {
  table.innerHTML = "";

  // API call
  let issues = await fetchIssues(currentSpace);

  // Filter by status
  if(filter === "open") {
    issues = issues.filter(issue => issue.status === "Open");
  }

  issues.forEach((issue, index)=>{
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><a class="ticket-link" href="/ticket.html?id=${issue.key}">${issue.key}</a></td>
      <td><a class="ticket-link" href="/ticket.html?id=${issue.key}">${issue.summary}</a></td>
      <td><span class="status-badge ${getStatusClass(issue.status)}">${issue.status}</span></td>
      <td>
        <select class="assignee-select" data-index="${index}">
          ${assignees.map(a=>`<option value="${a}" ${a===issue.assignee?'selected':''}>${a}</option>`).join('')}
        </select>
      </td>
      <td>${issue.reporter}</td>
    `;
    table.appendChild(row);
  });

  queueTitle.textContent = `${getSpaceName(currentSpace)} – ${filter === 'all' ? 'All Tickets' : 'All Open'}`;

  attachEvents(issues);
}

// --- 5. Assignee change events ---
function attachEvents(issues) {
  document.querySelectorAll(".assignee-select").forEach(select=>{
    select.addEventListener("change", e=>{
      const index = e.target.dataset.index;
      issues[index].assignee = e.target.value;
    });
  });
}

// --- 6. Filter buttons ---
document.querySelectorAll(".filter-button").forEach(btn=>{
  btn.addEventListener("click", e=>{
    const filter = e.target.dataset.filter; // 'all' or 'open'
    render(filter);
  });
});

// --- 7. Optional: Space select dropdown ---
if(spaceSelect){
  spaceSelect.value = currentSpace;
  spaceSelect.addEventListener("change", e=>{
    currentSpace = e.target.value;
    // Update URL without reload
    const newUrl = new URL(window.location);
    newUrl.searchParams.set("space", currentSpace);
    window.history.replaceState({}, '', newUrl);

    render(); // Re-render for new space
  });
}

// --- 8. INIT ---
render();
