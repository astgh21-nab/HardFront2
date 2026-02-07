// src/issueDetail.js
import { fetchIssueById, updateIssueAssignee } from './api.js';

// DOM container ID
const containerId = "issue-container";
const params = new URLSearchParams(window.location.search);
const ticketId = params.get("id");

// --- UI rendering function ---
function renderIssueDetail(issue, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = ''; // մաքրել նախորդը

    const mainDiv = document.createElement('div');
    mainDiv.className = 'issue-detail-container';

    // Վերնագիր
    const title = document.createElement('h1');
    title.className = 'issue-title';
    title.textContent = `${issue.key} - ${issue.summary}`;
    mainDiv.appendChild(title);

    // Status + assignee update
    const statusDiv = document.createElement('div');
    statusDiv.className = 'issue-status-div';
    statusDiv.innerHTML = `
        <p>Status: <span class="issue-status ${issue.status.replace(/\s/g,'')}">${issue.status}</span></p>
        <p>Reporter: ${issue.reporter}</p>
        <p>Assignee: <span id="assignee-name">${issue.assignee || '-'}</span></p>
        <input type="text" id="assignee-input" placeholder="New assignee"/>
        <button id="update-assignee-btn">Update Assignee</button>
    `;
    mainDiv.appendChild(statusDiv);

    // Description
    const descTitle = document.createElement('div');
    descTitle.className = 'section-title';
    descTitle.textContent = 'Description';
    mainDiv.appendChild(descTitle);

    const descDiv = document.createElement('div');
    descDiv.className = 'issue-description';
    descDiv.textContent = issue.description || 'No description provided.';
    mainDiv.appendChild(descDiv);

    container.appendChild(mainDiv);

    // Attach update event
    document.getElementById("update-assignee-btn").addEventListener("click", async () => {
        const newAssignee = document.getElementById("assignee-input").value.trim();
        if (!newAssignee) return alert("Enter assignee name");

        const updated = await updateIssueAssignee(issue.key, newAssignee);
        if (updated) {
            document.getElementById("assignee-name").textContent = updated.assignee;
            alert("Assignee updated!");
        } else {
            alert("Failed to update assignee");
        }
    });
}

// --- Fetch issue and render ---
async function renderIssue() {
    const container = document.getElementById(containerId);

    if (!ticketId) {
        container.innerHTML = "<h2>No ticket ID provided</h2>";
        return;
    }

    const issue = await fetchIssueById(ticketId);
    if (!issue) {
        container.innerHTML = "<h2>Ticket not found</h2>";
        return;
    }

    renderIssueDetail(issue, containerId);
}

// INIT
renderIssue();
