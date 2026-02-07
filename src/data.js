export const issues = [
  /* =======================
     IT SERVICE DESK
  ======================= */
  {
    key: "IT-101",
    space: "it",
    summary: "VPN not connecting",
    description: "User cannot connect to VPN from external network.",
    status: "Open",
    assignee: "Unassigned",
    reporter: "Arsen Hakobyan",
    requestType: "IT Support",
    priority: "High",
    openedAt: "2026-02-05",
    fields: {
      device: "Laptop",
      os: "Windows 11"
    }
  },
  {
    key: "IT-102",
    space: "it",
    summary: "Email not syncing",
    description: "Outlook emails are not syncing on user's laptop.",
    status: "Done",
    assignee: "Karen Harutyunyan",
    reporter: "Lusine Sargsyan",
    requestType: "IT Support",
    priority: "Medium",
    openedAt: "2026-02-01",
    fields: {
      application: "Outlook"
    }
  },
  {
    key: "IT-103",
    space: "it",
    summary: "Laptop running slow",
    description: "Laptop performance is slow after latest update.",
    status: "In Progress",
    assignee: "Hayk Grigoryan",
    reporter: "Mariam Petrosyan",
    requestType: "Physical Equipment",
    priority: "High",
    openedAt: "2026-02-03",
    fields: {
      equipmentType: "Laptop",
      reason: "Performance degradation after update"
    }
  },
  {
    key: "IT-104",
    space: "it",
    summary: "Cannot access shared drive",
    description: "User does not have access to shared network drive.",
    status: "Open",
    assignee: "Ani Karapetyan",
    reporter: "Gor Sargsyan",
    requestType: "Access Request",
    priority: "Medium",
    openedAt: "2026-02-04",
    fields: {
      resource: "Shared Drive"
    }
  },

  /* =======================
     INCIDENT MANAGEMENT
  ======================= */
  {
    key: "INC-201",
    space: "incident",
    summary: "Production server down",
    description: "Production server is not responding since 10:30 AM.",
    status: "Open",
    assignee: "Ani Karapetyan",
    reporter: "Anahit Mkrtchyan",
    requestType: "Incident",
    priority: "Highest",
    openedAt: "2026-02-06",
    fields: {
      environment: "Production",
      impact: "Service unavailable"
    }
  },
  {
    key: "INC-202",
    space: "incident",
    summary: "Database latency issue",
    description: "Database queries are slower than usual in production.",
    status: "In Progress",
    assignee: "Hayk Grigoryan",
    reporter: "Sargis Stepanyan",
    requestType: "Incident",
    priority: "High",
    openedAt: "2026-02-06",
    fields: {
      environment: "Production"
    }
  },

  /* =======================
     MAINTENANCE SERVICE DESK
  ======================= */
  {
    key: "MAINT-301",
    space: "maintenance",
    summary: "Air conditioner not working",
    description: "AC not cooling on 3rd floor.",
    status: "Open",
    assignee: "Unassigned",
    reporter: "Anna Karapetyan",
    requestType: "Facility Maintenance",
    priority: "Medium",
    openedAt: "2026-02-02",
    fields: {
      location: "3rd floor",
      equipment: "Air Conditioner"
    }
  },
  {
    key: "MAINT-302",
    space: "maintenance",
    summary: "Projector broken",
    description: "Conference room projector does not turn on.",
    status: "In Progress",
    assignee: "David Anderson",
    reporter: "Tigran Hakobyan",
    requestType: "Facility Maintenance",
    priority: "High",
    openedAt: "2026-02-03",
    fields: {
      location: "Conference Room"
    }
  },

  /* =======================
     CRM SERVICE DESK
  ======================= */
  {
    key: "CRM-401",
    space: "crm",
    summary: "Customer ticket missing",
    description: "Cannot find ticket submitted by client.",
    status: "Open",
    assignee: "Unassigned",
    reporter: "Anna Karapetyan",
    requestType: "CRM Support",
    priority: "Medium",
    openedAt: "2026-02-01",
    fields: {
      customerImpact: "Low"
    }
  },

  /* =======================
     DATABASE ADMINISTRATION
  ======================= */
  {
    key: "DB-501",
    space: "database",
    summary: "Database backup failed",
    description: "Nightly backup did not complete.",
    status: "Open",
    assignee: "Unassigned",
    reporter: "Anna Karapetyan",
    requestType: "Database Issue",
    priority: "High",
    openedAt: "2026-02-05",
    fields: {
      database: "PostgreSQL",
      job: "Nightly backup"
    }
  }
];
