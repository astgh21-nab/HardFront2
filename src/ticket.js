import { issues } from './data.js';
import { renderIssueDetail } from './IssueDetail.js';

// Ստանալ ticket id URL-ից
const params = new URLSearchParams(window.location.search);
const ticketId = params.get("id");

// Գտնել տվյալ ticket-ը
const ticket = issues.find(issue => issue.key === ticketId);

if (!ticket) {
    document.getElementById('issue-container').innerHTML = `
        <div style="padding:20px">
            <h2>❌ Ticket not found</h2>
            <a href="/" class="ticket-link">← Back to Queue</a>
        </div>
    `;
} else {
    // օգտագործել IssueDetail ռենդեր ֆունկցիան
    renderIssueDetail(ticket, 'issue-container');
}
