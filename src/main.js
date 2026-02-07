import './style.css';
import { issues } from './data.js';

const table = document.getElementById("issuesTable");
const queueTitle = document.getElementById("queueTitle");

/* =====================
   ASSIGNEES
===================== */
const assignees = [
    "Unassigned",
    "John Smith",
    "Emma Johnson",
    "Michael Brown",
    "Sophia Williams",
    "Daniel Miller",
    "Olivia Davis",
    "James Wilson",
    "Emily Taylor",
    "David Anderson"
];

/* =====================
   CURRENT STATE
===================== */
let currentSpace = "it";
let currentFilter = "all";

/* =====================
   STATUS CLASS
===================== */
function getStatusClass(status) {
    if (status === "Waiting for Line Manager") return "status-waiting-lm";
    if (status === "Waiting for InfoSec") return "status-waiting-is";
    if (status === "Open") return "status-open";
    if (status === "In Progress") return "status-progress";
    if (status === "Done") return "status-done";
    return "";
}

/* =====================
   RENDER FUNCTION
===================== */
function render() {
    table.innerHTML = "";

    // Ֆիլտր՝ ըստ space և filter
    let filtered = issues.filter(issue => issue.space === currentSpace);

    if (currentFilter === "open") {
        filtered = filtered.filter(issue => issue.status === "Open");
    }

    filtered.forEach((issue, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <a class="ticket-link" href="/ticket.html?id=${issue.key}">
                    ${issue.key}
                </a>
            </td>

            <td>
                <a class="ticket-link" href="/ticket.html?id=${issue.key}">
                    ${issue.summary}
                </a>
            </td>

            <td>
                <span class="status-badge ${getStatusClass(issue.status)}">
                    ${issue.status}
                </span>
            </td>

            <td>
                <select class="assignee-select" data-index="${index}">
                    ${assignees.map(a => `
                        <option value="${a}" ${a === issue.assignee ? "selected" : ""}>
                            ${a}
                        </option>
                    `).join("")}
                </select>
            </td>

            <td>${issue.reporter}</td>
        `;

        table.appendChild(row);
    });

    attachEvents();

    queueTitle.textContent =
        `${currentSpace === "it" ? "IT Service Desk" : "Incident Management"} – ${
            currentFilter === "all" ? "All Tickets" : "All Open"
        }`;
}

/* =====================
   ATTACH EVENTS
===================== */
function attachEvents() {
    document.querySelectorAll(".assignee-select").forEach(select => {
        select.addEventListener("change", e => {
            const index = e.target.dataset.index;
            issues[index].assignee = e.target.value;
        });
    });
}

/* =====================
   SIDEBAR NAVIGATION
   (Expandable submenu support)
===================== */
document.querySelectorAll(".space h4").forEach(header => {
    header.addEventListener("click", () => {
        const ul = header.nextElementSibling; // Submenu ul
        const isHidden = ul.classList.contains("hidden");

        // Փակել բոլոր submenus
        document.querySelectorAll(".space ul").forEach(menu => menu.classList.add("hidden"));

        // Բացել սեղմվածը
        if (isHidden) ul.classList.remove("hidden");
    });
});

document.querySelectorAll(".space ul li").forEach(li => {
    li.addEventListener("click", () => {
        // Ակտիվ դաս ավելացնել
        document.querySelectorAll(".space ul li").forEach(x => x.classList.remove("active"));
        li.classList.add("active");

        currentSpace = li.dataset.space;
        currentFilter = li.dataset.filter;
        render();
    });
});

/* =====================
   INIT
===================== */
render();
