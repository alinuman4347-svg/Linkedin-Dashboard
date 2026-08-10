// Realistic mock data for the LinkedIn Data Collection Dashboard.
// Swap this module for real API calls when a backend is available.

export const CURRENT_EMPLOYEE_ID = 'e1';

export const AVATAR_COLORS = [
  '#2563eb', '#7c3aed', '#0891b2', '#16a34a',
  '#d97706', '#dc2626', '#4338ca', '#0d9488',
];

export function initials(name) {
  return name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
}

export function avatarColor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

export function fmt(n) {
  return n.toLocaleString('en-US');
}

export const EMPLOYEES = [
  { id: 'e1', name: 'Sarah Chen', email: 'sarah.chen@datacollect.io', location: 'Germany', files: 24, total: 3200, valid: 2890, dup: 180, failed: 130, rate: 96, last: 'Jul 26, 2026', status: 'Active' },
  { id: 'e2', name: 'Miguel Torres', email: 'miguel.torres@datacollect.io', location: 'United States', files: 18, total: 2450, valid: 2210, dup: 140, failed: 100, rate: 94, last: 'Jul 25, 2026', status: 'Active' },
  { id: 'e3', name: 'Aisha Rahman', email: 'aisha.rahman@datacollect.io', location: 'United Kingdom', files: 15, total: 1980, valid: 1790, dup: 110, failed: 80, rate: 93, last: 'Jul 24, 2026', status: 'Active' },
  { id: 'e4', name: 'Tom Becker', email: 'tom.becker@datacollect.io', location: 'Netherlands', files: 9, total: 1120, valid: 960, dup: 90, failed: 70, rate: 89, last: 'Jul 20, 2026', status: 'Needs Review' },
  { id: 'e5', name: 'Elena Popescu', email: 'elena.popescu@datacollect.io', location: 'Portugal', files: 21, total: 2870, valid: 2600, dup: 160, failed: 110, rate: 95, last: 'Jul 27, 2026', status: 'Active' },
  { id: 'e6', name: 'James Whitfield', email: 'james.whitfield@datacollect.io', location: 'France', files: 6, total: 780, valid: 640, dup: 70, failed: 70, rate: 88, last: 'Jul 15, 2026', status: 'Inactive' },
  { id: 'e7', name: 'Priya Nair', email: 'priya.nair@datacollect.io', location: 'United Kingdom', files: 12, total: 1540, valid: 1390, dup: 90, failed: 60, rate: 94, last: 'Jul 23, 2026', status: 'Active' },
  { id: 'e8', name: 'Lucas Andrade', email: 'lucas.andrade@datacollect.io', location: 'Germany', files: 0, total: 0, valid: 0, dup: 0, failed: 0, rate: 0, last: '—', status: 'Upload Pending' },
];

export const UPLOADS = [
  { id: 'u1', file: 'linkedin_leads_july_w4.xlsx', by: 'Sarah Chen', date: 'Jul 26, 2026', rows: 620, imported: 590, dup: 20, failed: 10, status: 'Completed' },
  { id: 'u2', file: 'germany_profiles_batch3.csv', by: 'Miguel Torres', date: 'Jul 25, 2026', rows: 480, imported: 430, dup: 30, failed: 20, status: 'Partially Imported' },
  { id: 'u3', file: 'uk_tech_companies.xlsx', by: 'Elena Popescu', date: 'Jul 26, 2026', rows: 310, imported: 0, dup: 0, failed: 0, status: 'Processing', progress: 62 },
  { id: 'u4', file: 'sap_employees_export.xls', by: 'Aisha Rahman', date: 'Jul 24, 2026', rows: 275, imported: 260, dup: 10, failed: 5, status: 'Completed' },
  { id: 'u5', file: 'accenture_contacts_q3.xlsx', by: 'Priya Nair', date: 'Jul 23, 2026', rows: 190, imported: 170, dup: 12, failed: 8, status: 'Completed' },
  { id: 'u6', file: 'netherlands_leads_raw.csv', by: 'Tom Becker', date: 'Jul 20, 2026', rows: 340, imported: 0, dup: 0, failed: 340, status: 'Failed' },
  { id: 'u7', file: 'deloitte_partners_list.xlsx', by: 'James Whitfield', date: 'Jul 15, 2026', rows: 150, imported: 130, dup: 15, failed: 5, status: 'Completed' },
  { id: 'u8', file: 'microsoft_uk_division.xlsx', by: 'Sarah Chen', date: 'Jul 22, 2026', rows: 205, imported: 190, dup: 8, failed: 7, status: 'Completed' },
  { id: 'u9', file: 'france_marketing_leads.csv', by: 'Miguel Torres', date: 'Jul 18, 2026', rows: 128, imported: 0, dup: 0, failed: 128, status: 'Rejected' },
  { id: 'u10', file: 'portugal_startup_contacts.xlsx', by: 'Elena Popescu', date: 'Jul 27, 2026', rows: 96, imported: 40, dup: 0, failed: 0, status: 'Processing', progress: 35 },
];

export const PROFILES = [
  { id: 'p1', name: 'Anna Keller', email: 'anna.keller@microsoft.com', location: 'Germany', company: 'Microsoft', title: 'Senior Product Manager', url: 'https://linkedin.com/in/annakeller', by: 'Sarah Chen', date: 'Jul 27, 2026', lead: 'Qualified' },
  { id: 'p2', name: 'David Osei', email: 'david.osei@amazon.co.uk', location: 'United Kingdom', company: 'Amazon', title: 'Operations Lead', url: 'https://linkedin.com/in/davidosei', by: 'Miguel Torres', date: 'Jul 26, 2026', lead: 'Contacted' },
  { id: 'p3', name: 'Sophie Laurent', email: 'sophie.laurent@sap.com', location: 'France', company: 'SAP', title: 'HR Business Partner', url: 'https://linkedin.com/in/sophielaurent', by: 'Elena Popescu', date: 'Jul 27, 2026', lead: 'New' },
  { id: 'p4', name: 'Ravi Kapoor', email: 'ravi.kapoor@siemens.com', location: 'United Kingdom', company: 'Siemens', title: 'Automation Engineer', url: 'https://linkedin.com/in/ravikapoor', by: 'Priya Nair', date: 'Jul 25, 2026', lead: 'Follow-Up' },
  { id: 'p5', name: 'Mark Johnson', email: 'mark.johnson@deloitte.com', location: 'United States', company: 'Deloitte', title: 'Senior Consultant', url: 'https://linkedin.com/in/markjohnson', by: 'James Whitfield', date: 'Jul 24, 2026', lead: 'Interested' },
  { id: 'p6', name: 'Julia Fischer', email: 'julia.fischer@accenture.com', location: 'Germany', company: 'Accenture', title: 'Talent Acquisition Lead', url: 'https://linkedin.com/in/juliafischer', by: 'Sarah Chen', date: 'Jul 26, 2026', lead: 'Converted' },
  { id: 'p7', name: 'Peter van Dijk', email: 'peter.vandijk@microsoft.com', location: 'Netherlands', company: 'Microsoft', title: 'Cloud Solutions Architect', url: 'https://linkedin.com/in/petervandijk', by: 'Aisha Rahman', date: 'Jul 23, 2026', lead: 'Qualified' },
  { id: 'p8', name: 'Carla Mendes', email: 'carla.mendes@amazon.com', location: 'Portugal', company: 'Amazon', title: 'Data Analyst', url: 'https://linkedin.com/in/carlamendes', by: 'Elena Popescu', date: 'Jul 27, 2026', lead: 'New' },
  { id: 'p9', name: "Liam O'Brien", email: 'liam.obrien@sap.com', location: 'United Kingdom', company: 'SAP', title: 'Sales Director', url: 'https://linkedin.com/in/liamobrien', by: 'Miguel Torres', date: 'Jul 20, 2026', lead: 'Contacted' },
  { id: 'p10', name: 'Nina Weber', email: 'nina.weber@siemens.com', location: 'Germany', company: 'Siemens', title: 'Project Manager', url: 'https://linkedin.com/in/ninaweber', by: 'Tom Becker', date: 'Jul 19, 2026', lead: 'Not Interested' },
  { id: 'p11', name: 'Tom Reynolds', email: 'tom.reynolds@deloitte.com', location: 'United States', company: 'Deloitte', title: 'Audit Manager', url: 'https://linkedin.com/in/tomreynolds', by: 'James Whitfield', date: 'Jul 14, 2026', lead: 'Follow-Up' },
  { id: 'p12', name: 'Ines Costa', email: 'ines.costa@accenture.com', location: 'Portugal', company: 'Accenture', title: 'Strategy Consultant', url: 'https://linkedin.com/in/inescosta', by: 'Elena Popescu', date: 'Jul 26, 2026', lead: 'Interested' },
  { id: 'p13', name: 'Hugo Martin', email: 'hugo.martin@microsoft.com', location: 'France', company: 'Microsoft', title: 'Account Executive', url: 'https://linkedin.com/in/hugomartin', by: 'Priya Nair', date: 'Jul 22, 2026', lead: 'Qualified' },
  { id: 'p14', name: 'Emily Clarke', email: 'emily.clarke@amazon.co.uk', location: 'United Kingdom', company: 'Amazon', title: 'Supply Chain Manager', url: 'https://linkedin.com/in/emilyclarke', by: 'Miguel Torres', date: 'Jul 25, 2026', lead: 'New' },
  { id: 'p15', name: 'Lukas Schmidt', email: 'lukas.schmidt@sap.com', location: 'Germany', company: 'SAP', title: 'Software Engineer', url: 'https://linkedin.com/in/lukasschmidt', by: 'Sarah Chen', date: 'Jul 27, 2026', lead: 'Contacted' },
  { id: 'p16', name: 'Sara Almeida', email: 'sara.almeida@siemens.com', location: 'Portugal', company: 'Siemens', title: 'Marketing Manager', url: 'https://linkedin.com/in/saraalmeida', by: 'Aisha Rahman', date: 'Jul 21, 2026', lead: 'Converted' },
  { id: 'p17', name: 'Chris Bailey', email: 'chris.bailey@deloitte.com', location: 'United States', company: 'Deloitte', title: 'Risk Advisor', url: 'https://linkedin.com/in/chrisbailey', by: 'James Whitfield', date: 'Jul 13, 2026', lead: 'Not Interested' },
  { id: 'p18', name: 'Marie Dubois', email: 'marie.dubois@accenture.com', location: 'France', company: 'Accenture', title: 'Change Manager', url: 'https://linkedin.com/in/mariedubois', by: 'Elena Popescu', date: 'Jul 24, 2026', lead: 'Interested' },
  { id: 'p19', name: 'Jeroen Bakker', email: 'jeroen.bakker@microsoft.com', location: 'Netherlands', company: 'Microsoft', title: 'DevOps Lead', url: 'https://linkedin.com/in/jeroenbakker', by: 'Aisha Rahman', date: 'Jul 20, 2026', lead: 'Qualified' },
  { id: 'p20', name: 'Rebecca Ford', email: 'rebecca.ford@amazon.com', location: 'United States', company: 'Amazon', title: 'Recruiter', url: 'https://linkedin.com/in/rebeccaford', by: 'Priya Nair', date: 'Jul 18, 2026', lead: 'Follow-Up' },
];

export const LINE_DATA = {
  daily: { labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], uploaded: [210, 260, 240, 300, 320, 150, 90], imported: [190, 235, 215, 275, 290, 130, 75], failed: [20, 25, 25, 25, 30, 20, 15] },
  weekly: { labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'], uploaded: [1450, 1620, 1580, 1800, 1900, 2050], imported: [1300, 1470, 1420, 1650, 1740, 1890], failed: [150, 150, 160, 150, 160, 160] },
  monthly: { labels: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'], uploaded: [5200, 5800, 6100, 6700, 7200, 7850], imported: [4700, 5300, 5600, 6150, 6650, 7300], failed: [500, 500, 500, 550, 550, 550] },
};

export const LOCATIONS = [
  { name: 'Germany', value: 3120 },
  { name: 'United Kingdom', value: 2840 },
  { name: 'United States', value: 2460 },
  { name: 'Portugal', value: 1580 },
  { name: 'Netherlands', value: 1340 },
  { name: 'France', value: 1180 },
];

export const COMPANIES = [
  { name: 'Microsoft', value: 2210 },
  { name: 'Amazon', value: 1980 },
  { name: 'SAP', value: 1740 },
  { name: 'Siemens', value: 1390 },
  { name: 'Deloitte', value: 1120 },
  { name: 'Accenture', value: 980 },
];

export const EMP_STATUS_STYLE = {
  Active: { bg: '#dcfce7', color: '#16a34a', dot: '#16a34a' },
  Inactive: { bg: '#f1f2f6', color: '#6b7280', dot: '#9ca3af' },
  'Upload Pending': { bg: '#ffedd5', color: '#c2760a', dot: '#d97706' },
  'Needs Review': { bg: '#fee2e2', color: '#dc2626', dot: '#dc2626' },
};

export const UPLOAD_STATUS_STYLE = {
  Completed: { bg: '#dcfce7', color: '#16a34a' },
  'Partially Imported': { bg: '#ffedd5', color: '#c2760a' },
  Processing: { bg: '#dbeafe', color: '#1d4ed8' },
  Failed: { bg: '#fee2e2', color: '#dc2626' },
  Rejected: { bg: '#f1f2f6', color: '#6b7280' },
};

export const LEAD_STATUS_STYLE = {
  New: { bg: '#dbeafe', color: '#1d4ed8' },
  Contacted: { bg: '#e0e7ff', color: '#4338ca' },
  Interested: { bg: '#fef3c7', color: '#b45309' },
  'Follow-Up': { bg: '#ffedd5', color: '#c2760a' },
  Qualified: { bg: '#dcfce7', color: '#16a34a' },
  Converted: { bg: '#d1fae5', color: '#047857' },
  'Not Interested': { bg: '#f1f2f6', color: '#6b7280' },
};

export const NAV_ITEMS = [
  { key: 'dashboard', label: 'Dashboard', admin: true, emp: true },
  { key: 'profiles', label: 'All Profiles', admin: true, emp: true },
  { key: 'add', label: 'Add Profile', admin: true, emp: true },
  { key: 'excel', label: 'Excel Upload', admin: true, emp: true },
  { key: 'history', label: 'Upload History', admin: true, emp: true },
  { key: 'employees', label: 'Employees', admin: true, emp: false },
  { key: 'reports', label: 'Reports', admin: true, emp: false },
  { key: 'duplicates', label: 'Duplicate Records', admin: true, emp: true },
  { key: 'failed', label: 'Failed Records', admin: true, emp: true },
  { key: 'activity', label: 'Activity Log', admin: true, emp: false },
  { key: 'export', label: 'Data Export', admin: true, emp: false },
  { key: 'settings', label: 'Settings', admin: true, emp: true },
  { key: 'logout', label: 'Logout', admin: true, emp: true },
];

export const STEP_LABELS = [
  'Upload File', 'Select Worksheet', 'Preview Data', 'Map Columns',
  'Validate Records', 'Review Duplicates', 'Confirm Import', 'View Import Results',
];

export const DUPLICATE_RECORDS = [
  { id: 'd1', name: 'Anna Keller', email: 'anna.keller@microsoft.com', matches: 'Anna Keller (p1)', by: 'Sarah Chen', date: 'Jul 27, 2026', similarity: 98 },
  { id: 'd2', name: "Liam O'Brien", email: 'liam.obrien@sap.com', matches: "Liam O'Brien (p9)", by: 'Miguel Torres', date: 'Jul 20, 2026', similarity: 95 },
  { id: 'd3', name: 'Nina Weber', email: 'nina.weber@siemens.com', matches: 'Nina Weber (p10)', by: 'Tom Becker', date: 'Jul 19, 2026', similarity: 92 },
  { id: 'd4', name: 'Julia Fischer', email: 'julia.fischer@accenture.com', matches: 'Julia Fischer (p6)', by: 'Sarah Chen', date: 'Jul 26, 2026', similarity: 100 },
  { id: 'd5', name: 'Mark Johnson', email: 'mark.johnson@deloitte.com', matches: 'Mark Johnson (p5)', by: 'James Whitfield', date: 'Jul 24, 2026', similarity: 89 },
  { id: 'd6', name: 'Emily Clarke', email: 'emily.clarke@amazon.co.uk', matches: 'Emily Clarke (p14)', by: 'Miguel Torres', date: 'Jul 25, 2026', similarity: 91 },
];

export const FAILED_RECORDS = [
  { id: 'f1', row: 12, file: 'linkedin_leads_july_w4.xlsx', name: 'Unknown', email: 'k.mueller[at]sap', reason: 'Invalid email format', by: 'Sarah Chen', date: 'Jul 26, 2026' },
  { id: 'f2', row: 45, file: 'germany_profiles_batch3.csv', name: '—', email: '', reason: 'Missing required field: Full Name', by: 'Miguel Torres', date: 'Jul 25, 2026' },
  { id: 'f3', row: 8, file: 'netherlands_leads_raw.csv', name: 'Bram de Groot', email: 'bram@company', reason: 'Invalid email format', by: 'Tom Becker', date: 'Jul 20, 2026' },
  { id: 'f4', row: 102, file: 'netherlands_leads_raw.csv', name: 'Fleur Jansen', email: 'fleur.jansen@corp.nl', reason: 'Duplicate LinkedIn URL in same file', by: 'Tom Becker', date: 'Jul 20, 2026' },
  { id: 'f5', row: 31, file: 'france_marketing_leads.csv', name: 'Unknown', email: 'unknown', reason: 'Missing required field: Company', by: 'Miguel Torres', date: 'Jul 18, 2026' },
  { id: 'f6', row: 3, file: 'france_marketing_leads.csv', name: 'Unknown', email: 'unknown', reason: 'Corrupted row data', by: 'Miguel Torres', date: 'Jul 18, 2026' },
  { id: 'f7', row: 76, file: 'sap_employees_export.xls', name: 'Otto Braun', email: 'otto.braun@sap', reason: 'Invalid email format', by: 'Aisha Rahman', date: 'Jul 24, 2026' },
];

export const ACTIVITY_LOG = [
  { id: 'a1', who: 'Sarah Chen', action: 'uploaded a file', target: 'linkedin_leads_july_w4.xlsx', time: 'Today, 10:42 AM', type: 'upload' },
  { id: 'a2', who: 'Elena Popescu', action: 'started processing', target: 'uk_tech_companies.xlsx', time: 'Today, 09:15 AM', type: 'upload' },
  { id: 'a3', who: 'Admin (Alex Morgan)', action: 'disabled account for', target: 'James Whitfield', time: 'Yesterday, 4:03 PM', type: 'admin' },
  { id: 'a4', who: 'Miguel Torres', action: 'marked as duplicate', target: 'Anna Keller', time: 'Yesterday, 2:47 PM', type: 'duplicate' },
  { id: 'a5', who: 'Priya Nair', action: 'added a profile manually', target: 'Ravi Kapoor', time: 'Yesterday, 11:20 AM', type: 'profile' },
  { id: 'a6', who: 'Admin (Alex Morgan)', action: 'exported a report', target: 'Q3 Data Quality Report', time: '2 days ago', type: 'admin' },
  { id: 'a7', who: 'Tom Becker', action: 'upload failed for', target: 'netherlands_leads_raw.csv', time: '3 days ago', type: 'failed' },
  { id: 'a8', who: 'Aisha Rahman', action: 'uploaded a file', target: 'sap_employees_export.xls', time: '4 days ago', type: 'upload' },
];
