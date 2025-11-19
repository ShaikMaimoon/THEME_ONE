// Mock data for TimeTracker application

export const mockUsers = [
  { id: 'EMP-00001', username: 'vjkumar', name: 'Vijay Kumar', email: 'vijay@company.com', role: 'Super Admin', type: 'Employee', status: 'Active', department: 'Engineering', designation: 'Tech Lead' },
  { id: 'EMP-00002', username: 'srao', name: 'Sarah Rao', email: 'sarah@company.com', role: 'Project Manager', type: 'Employee', status: 'Active', department: 'Engineering', designation: 'Project Manager' },
  { id: 'EMP-00003', username: 'mkulkarni', name: 'Mangesh Kulkarni', email: 'mangesh@company.com', role: 'Developer', type: 'Employee', status: 'Active', department: 'Engineering', designation: 'Python Developer' },
  { id: 'EMP-00004', username: 'pvarkey', name: 'Phanikarun Varkey', email: 'phani@company.com', role: 'Developer', type: 'Employee', status: 'Active', department: 'Engineering', designation: 'React Developer' },
  { id: 'EMP-00005', username: 'bganesh', name: 'Babu Ganesh', email: 'babu@company.com', role: 'Tester', type: 'Employee', status: 'Active', department: 'QA', designation: 'Tester' },
];

export const mockClients = [
  { id: 'CLI-001', code: 'ACME', name: 'Acme Corporation', industry: 'Technology', status: 'Active', type: 'Strategic Partner', accountManager: 'Sarah Rao', country: 'United States', revenue: 285000, activeProjects: 3 },
  { id: 'CLI-002', code: 'GLOB', name: 'Global Tech Solutions', industry: 'Finance', status: 'Active', type: 'Existing', accountManager: 'Vijay Kumar', country: 'United Kingdom', revenue: 420000, activeProjects: 5 },
  { id: 'CLI-003', code: 'INNOV', name: 'Innovation Labs Inc', industry: 'Healthcare', status: 'Active', type: 'New', accountManager: 'Sarah Rao', country: 'Canada', revenue: 175000, activeProjects: 2 },
  { id: 'CLI-004', code: 'TECH', name: 'TechVentures Ltd', industry: 'Manufacturing', status: 'On Hold', type: 'Existing', accountManager: 'Vijay Kumar', country: 'Germany', revenue: 0, activeProjects: 0 },
];

export const mockContacts = [
  { id: 'CNT-001', name: 'John Anderson', email: 'j.anderson@acme.com', phone: '+1-555-0101', title: 'VP Engineering', client: 'Acme Corporation', clientId: 'CLI-001', role: 'Sponsor', status: 'Active', department: 'Engineering' },
  { id: 'CNT-002', name: 'Emily Chen', email: 'e.chen@acme.com', phone: '+1-555-0102', title: 'Product Manager', client: 'Acme Corporation', clientId: 'CLI-001', role: 'Stakeholder', status: 'Active', department: 'Product' },
  { id: 'CNT-003', name: 'Michael Brown', email: 'm.brown@globaltech.com', phone: '+44-20-1234-5678', title: 'CTO', client: 'Global Tech Solutions', clientId: 'CLI-002', role: 'Decision Maker', status: 'Active', department: 'Technology' },
  { id: 'CNT-004', name: 'Lisa Martinez', email: 'l.martinez@innovlabs.com', phone: '+1-416-555-0103', title: 'Technical Lead', client: 'Innovation Labs Inc', clientId: 'CLI-003', role: 'Technical Contact', status: 'Active', department: 'IT' },
];

export const mockProjects = [
  { id: 'PROJ-001', code: 'ACME-2025-001', name: 'ERP Implementation Phase 2', client: 'Acme Corporation', clientId: 'CLI-001', status: 'Active', type: 'New Development', priority: 'High', startDate: '2025-01-15', endDate: '2025-06-30', budget: 2400, actual: 1250, remaining: 1150, progress: 52, variance: 4.5, health: 'Green', pm: 'Sarah Rao' },
  { id: 'PROJ-002', code: 'GLOB-2025-002', name: 'Financial Dashboard Modernization', client: 'Global Tech Solutions', clientId: 'CLI-002', status: 'Active', type: 'Maintenance', priority: 'Critical', startDate: '2025-02-01', endDate: '2025-04-30', budget: 1800, actual: 980, remaining: 820, progress: 54, variance: -2.1, health: 'Green', pm: 'Vijay Kumar' },
  { id: 'PROJ-003', code: 'INNOV-2025-003', name: 'Patient Portal Development', client: 'Innovation Labs Inc', clientId: 'CLI-003', status: 'Active', type: 'New Development', priority: 'High', startDate: '2025-03-01', endDate: '2025-08-31', budget: 3200, actual: 850, remaining: 2350, progress: 27, variance: 8.2, health: 'Yellow', pm: 'Sarah Rao' },
  { id: 'PROJ-004', code: 'ACME-2025-004', name: 'Mobile App Enhancement', client: 'Acme Corporation', clientId: 'CLI-001', status: 'Active', type: 'Consulting', priority: 'Medium', startDate: '2025-04-01', endDate: '2025-05-31', budget: 960, actual: 320, remaining: 640, progress: 33, variance: 1.5, health: 'Green', pm: 'Vijay Kumar' },
  { id: 'PROJ-005', code: 'GLOB-2025-005', name: 'Security Audit & Compliance', client: 'Global Tech Solutions', clientId: 'CLI-002', status: 'Completed', type: 'Consulting', priority: 'Critical', startDate: '2024-11-01', endDate: '2025-01-31', budget: 1200, actual: 1180, remaining: 20, progress: 98, variance: -1.7, health: 'Green', pm: 'Sarah Rao' },
];

export const mockProjectMembers = [
  { id: 'MEM-001', projectId: 'PROJ-001', userId: 'EMP-00002', name: 'Sarah Rao', role: 'Project Manager', allocation: 100, startDate: '2025-01-15', billable: true, status: 'Active' },
  { id: 'MEM-002', projectId: 'PROJ-001', userId: 'EMP-00003', name: 'Mangesh Kulkarni', role: 'Developer', allocation: 80, startDate: '2025-01-20', billable: true, status: 'Active' },
  { id: 'MEM-003', projectId: 'PROJ-001', userId: 'EMP-00004', name: 'Phanikarun Varkey', role: 'Developer', allocation: 75, startDate: '2025-01-20', billable: true, status: 'Active' },
  { id: 'MEM-004', projectId: 'PROJ-001', userId: 'EMP-00005', name: 'Babu Ganesh', role: 'Tester', allocation: 50, startDate: '2025-02-01', billable: true, status: 'Active' },
  { id: 'MEM-005', projectId: 'PROJ-002', userId: 'EMP-00001', name: 'Vijay Kumar', role: 'Project Manager', allocation: 60, startDate: '2025-02-01', billable: true, status: 'Active' },
  { id: 'MEM-006', projectId: 'PROJ-002', userId: 'EMP-00003', name: 'Mangesh Kulkarni', role: 'Developer', allocation: 20, startDate: '2025-02-05', billable: true, status: 'Active' },
];

export const mockTasks = [
  { id: 'TASK-001', projectId: 'PROJ-001', code: '1.1', name: 'Requirements Gathering', description: 'Gather and document all requirements', status: 'Done', priority: 'High', assignee: 'Sarah Rao', estimated: 80, actual: 75, remaining: 0, progress: 100, startDate: '2025-01-15', endDate: '2025-01-30', dueDate: '2025-01-30', variance: -6.3, phase: 'Phase 1: Planning' },
  { id: 'TASK-002', projectId: 'PROJ-001', code: '1.2', name: 'Technical Architecture Design', description: 'Design system architecture and database schema', status: 'Done', priority: 'High', assignee: 'Mangesh Kulkarni', estimated: 120, actual: 128, remaining: 0, progress: 100, startDate: '2025-02-01', endDate: '2025-02-20', dueDate: '2025-02-20', variance: 6.7, phase: 'Phase 1: Planning' },
  { id: 'TASK-003', projectId: 'PROJ-001', code: '2.1', name: 'Backend API Development', description: 'Develop RESTful APIs for core modules', status: 'In Progress', priority: 'Critical', assignee: 'Mangesh Kulkarni', estimated: 320, actual: 185, remaining: 145, progress: 58, startDate: '2025-02-21', endDate: '2025-04-15', dueDate: '2025-04-15', variance: 3.1, phase: 'Phase 2: Development' },
  { id: 'TASK-004', projectId: 'PROJ-001', code: '2.2', name: 'Frontend UI Implementation', description: 'Build React components and pages', status: 'In Progress', priority: 'Critical', assignee: 'Phanikarun Varkey', estimated: 280, actual: 142, remaining: 150, progress: 51, startDate: '2025-03-01', endDate: '2025-04-30', dueDate: '2025-04-30', variance: 4.3, phase: 'Phase 2: Development' },
  { id: 'TASK-005', projectId: 'PROJ-001', code: '2.3', name: 'Database Implementation', description: 'Set up MongoDB collections and indexes', status: 'Done', priority: 'High', assignee: 'Mangesh Kulkarni', estimated: 60, actual: 58, remaining: 0, progress: 100, startDate: '2025-02-21', endDate: '2025-03-05', dueDate: '2025-03-05', variance: -3.3, phase: 'Phase 2: Development' },
  { id: 'TASK-006', projectId: 'PROJ-001', code: '3.1', name: 'Integration Testing', description: 'End-to-end testing of all modules', status: 'New', priority: 'High', assignee: 'Babu Ganesh', estimated: 160, actual: 0, remaining: 160, progress: 0, startDate: '2025-05-01', endDate: '2025-05-31', dueDate: '2025-05-31', variance: 0, phase: 'Phase 3: Testing' },
  { id: 'TASK-007', projectId: 'PROJ-001', code: '3.2', name: 'User Acceptance Testing', description: 'UAT with client stakeholders', status: 'New', priority: 'Medium', assignee: 'Sarah Rao', estimated: 80, actual: 0, remaining: 80, progress: 0, startDate: '2025-06-01', endDate: '2025-06-20', dueDate: '2025-06-20', variance: 0, phase: 'Phase 3: Testing' },
  { id: 'TASK-008', projectId: 'PROJ-002', code: '1.1', name: 'Dashboard Wireframes', description: 'Create wireframes for new dashboard', status: 'Done', priority: 'High', assignee: 'Vijay Kumar', estimated: 40, actual: 38, remaining: 0, progress: 100, startDate: '2025-02-01', endDate: '2025-02-10', dueDate: '2025-02-10', variance: -5.0, phase: 'Phase 1: Design' },
  { id: 'TASK-009', projectId: 'PROJ-002', code: '2.1', name: 'React Dashboard Components', description: 'Build reusable chart components', status: 'In Progress', priority: 'Critical', assignee: 'Mangesh Kulkarni', estimated: 200, actual: 115, remaining: 90, progress: 58, startDate: '2025-02-15', endDate: '2025-04-10', dueDate: '2025-04-10', variance: 2.5, phase: 'Phase 2: Development' },
  { id: 'TASK-010', projectId: 'PROJ-002', code: '2.2', name: 'API Integration', description: 'Connect frontend to existing APIs', status: 'Blocked', priority: 'Critical', assignee: 'Mangesh Kulkarni', estimated: 80, actual: 25, remaining: 60, progress: 31, startDate: '2025-03-15', endDate: '2025-04-05', dueDate: '2025-04-05', variance: 6.3, blockedReason: 'Waiting for API documentation from client', phase: 'Phase 2: Development' },
];

export const mockTimeEntries = [
  { id: 'TE-001', userId: 'EMP-00003', userName: 'Mangesh Kulkarni', projectId: 'PROJ-001', projectName: 'ERP Implementation Phase 2', taskId: 'TASK-003', taskName: 'Backend API Development', date: '2025-11-18', hours: 8, description: 'Implemented authentication APIs and middleware', status: 'Approved', billable: true, approver: 'Sarah Rao' },
  { id: 'TE-002', userId: 'EMP-00004', userName: 'Phanikarun Varkey', projectId: 'PROJ-001', projectName: 'ERP Implementation Phase 2', taskId: 'TASK-004', taskName: 'Frontend UI Implementation', date: '2025-11-18', hours: 7.5, description: 'Built dashboard components with React', status: 'Approved', billable: true, approver: 'Sarah Rao' },
  { id: 'TE-003', userId: 'EMP-00003', userName: 'Mangesh Kulkarni', projectId: 'PROJ-002', projectName: 'Financial Dashboard Modernization', taskId: 'TASK-009', taskName: 'React Dashboard Components', date: '2025-11-18', hours: 2, description: 'Code review and bug fixes', status: 'Approved', billable: true, approver: 'Vijay Kumar' },
  { id: 'TE-004', userId: 'EMP-00002', userName: 'Sarah Rao', projectId: 'PROJ-001', projectName: 'ERP Implementation Phase 2', taskId: 'TASK-001', taskName: 'Requirements Gathering', date: '2025-11-18', hours: 6, description: 'Client meeting and requirement documentation', status: 'Submitted', billable: true, approver: 'Vijay Kumar' },
  { id: 'TE-005', userId: 'EMP-00001', userName: 'Vijay Kumar', projectId: 'PROJ-002', projectName: 'Financial Dashboard Modernization', taskId: 'TASK-008', taskName: 'Dashboard Wireframes', date: '2025-11-18', hours: 5, description: 'Reviewed and updated wireframes based on feedback', status: 'Submitted', billable: true, approver: 'Sarah Rao' },
];

export const mockApprovals = [
  { id: 'APR-001', employeeName: 'Sarah Rao', employeeId: 'EMP-00002', period: 'Week 47 (Nov 17-23, 2025)', totalHours: 38, billableHours: 35, status: 'Pending', submittedDate: '2025-11-18', projectsCount: 2, entries: 8 },
  { id: 'APR-002', employeeName: 'Vijay Kumar', employeeId: 'EMP-00001', period: 'Week 47 (Nov 17-23, 2025)', totalHours: 40, billableHours: 38, status: 'Pending', submittedDate: '2025-11-18', projectsCount: 2, entries: 9 },
  { id: 'APR-003', employeeName: 'Mangesh Kulkarni', employeeId: 'EMP-00003', period: 'Week 46 (Nov 10-16, 2025)', totalHours: 42, billableHours: 42, status: 'Approved', submittedDate: '2025-11-16', approvedDate: '2025-11-17', projectsCount: 2, entries: 10 },
  { id: 'APR-004', employeeName: 'Phanikarun Varkey', employeeId: 'EMP-00004', period: 'Week 46 (Nov 10-16, 2025)', totalHours: 40, billableHours: 40, status: 'Approved', submittedDate: '2025-11-16', approvedDate: '2025-11-17', projectsCount: 1, entries: 8 },
];

export const mockRoles = [
  { id: 'ROL-0001', code: 'ROL-0001', name: 'Super Admin', description: 'Super Admin has unrestricted access to all modules', usersCount: 1, createdBy: 'System', createdOn: '2025-09-01', updatedBy: 'Vijay Kumar', updatedOn: '2025-11-10' },
  { id: 'ROL-0002', code: 'ROL-0002', name: 'Project Manager', description: 'Project Manager can manage projects and approve timesheets', usersCount: 3, createdBy: 'System', createdOn: '2025-09-01', updatedBy: 'Vijay Kumar', updatedOn: '2025-10-15' },
  { id: 'ROL-0003', code: 'ROL-0003', name: 'Developer', description: 'Developer can log time and view assigned tasks', usersCount: 12, createdBy: 'Vijay Kumar', createdOn: '2025-10-30', updatedBy: 'Vijay Kumar', updatedOn: '2025-11-10' },
  { id: 'ROL-0004', code: 'ROL-0004', name: 'Tester', description: 'Tester can log time for testing tasks', usersCount: 5, createdBy: 'Vijay Kumar', createdOn: '2025-11-05', updatedBy: null, updatedOn: null },
];

export const mockLookups = {
  designations: [
    { code: '10001001', displayName: 'DevOps', dbName: 'DevOPS', description: 'DevOps Engineer', valueType: 'system', lookupListId: '01' },
    { code: '10001002', displayName: 'Tester', dbName: 'Tester', description: 'QA Tester', valueType: 'system', lookupListId: '01' },
    { code: '10001003', displayName: 'Python Developer', dbName: 'Python Developer', description: 'Python Developer', valueType: 'user', lookupListId: '01' },
    { code: '10001004', displayName: 'React Developer', dbName: 'React Developer', description: 'React Developer', valueType: 'user', lookupListId: '01' },
    { code: '10001005', displayName: 'Project Manager', dbName: 'Project Manager', description: 'Project Manager', valueType: 'user', lookupListId: '01' },
    { code: '10001006', displayName: 'Tech Lead', dbName: 'Team Lead', description: 'Tech Lead', valueType: 'user', lookupListId: '01' },
  ],
  departments: [
    { code: '10002001', displayName: 'Engineering', dbName: 'Engineering', description: 'Engineering Department', valueType: 'system', lookupListId: '02' },
    { code: '10002002', displayName: 'Product', dbName: 'Product', description: 'Product Department', valueType: 'system', lookupListId: '02' },
    { code: '10002003', displayName: 'QA', dbName: 'QA', description: 'Quality Assurance', valueType: 'system', lookupListId: '02' },
    { code: '10002004', displayName: 'Design', dbName: 'Design', description: 'Design Department', valueType: 'user', lookupListId: '02' },
  ],
};

export const mockDashboardStats = {
  totalHours: 1847,
  activeProjects: 4,
  pendingApprovals: 2,
  totalTasks: 18,
  billableUtilization: 76,
  projectUtilization: 82,
  teamSize: 5,
  clientsCount: 4,
};

export const mockReports = [
  { id: 'RPT-001', name: 'Project Utilization Report', category: 'Utilization', description: 'Shows time allocation across projects', lastGenerated: '2025-11-18', format: 'PDF' },
  { id: 'RPT-002', name: 'Individual Utilization Report', category: 'Utilization', description: 'Employee-wise time breakdown', lastGenerated: '2025-11-17', format: 'Excel' },
  { id: 'RPT-003', name: 'Time Submission Compliance', category: 'Compliance', description: 'Tracks timesheet submission on time', lastGenerated: '2025-11-18', format: 'PDF' },
  { id: 'RPT-004', name: 'Approval Compliance Report', category: 'Compliance', description: 'Manager approval responsiveness', lastGenerated: '2025-11-17', format: 'Excel' },
  { id: 'RPT-005', name: 'Variance Report', category: 'Variance', description: 'Project-level variance analysis', lastGenerated: '2025-11-18', format: 'PDF' },
  { id: 'RPT-006', name: 'Bench Report', category: 'Utilization', description: 'Employees available for new work', lastGenerated: '2025-11-16', format: 'Excel' },
];
