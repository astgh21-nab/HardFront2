// src/api.js
export async function fetchIssues(space = "all") {
    try {
        // Այստեղ գրիր իրական API URL-ը
        const url = `https://example.com/api/issues${space !== "all" ? "?space=" + space : ""}`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                // Եթե API պահանջում է token
                // "Authorization": "Bearer YOUR_TOKEN"
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const data = await response.json();
        return data; // պետք է վերադարձնի array of issues
    } catch (error) {
        console.error("Failed to fetch issues:", error);
        return []; // fallback՝ դատարկ array
    }
}

export async function fetchIssueById(issueId) {
    try {
        const url = `https://example.com/api/issues/${issueId}`;
        const response = await fetch(url, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            }
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const issue = await response.json();
        return issue;
    } catch (error) {
        console.error(`Failed to fetch issue ${issueId}:`, error);
        return null; // fallback՝ չի գտնվել
    }
}

// Ունենանք նաև POST/PUT օրինակ, եթե ուզում ես assignee փոփոխել
export async function updateIssueAssignee(issueId, assignee) {
    try {
        const url = `https://example.com/api/issues/${issueId}`;
        const response = await fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ assignee })
        });

        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const updated = await response.json();
        return updated;
    } catch (error) {
        console.error(`Failed to update issue ${issueId}:`, error);
        return null;
    }
}
