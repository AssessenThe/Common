export const modules = [
  { id: 'projects', label: 'Projects', icon: '◫' },
  { id: 'clients', label: 'Clients', icon: '◎' },
  { id: 'finance', label: 'Finance', icon: '↗' },
  { id: 'hiring', label: 'Hiring', icon: '♧' },
  { id: 'sales', label: 'Sales', icon: '⌁' },
];

export const clients = [
  { id: 'northstar', name: 'Northstar Coffee', initials: 'NC', color: 'peach', contact: 'Olivia Chen', email: 'olivia@northstar.co', phone: '+1 (415) 555-0182', tier: 'Retainer', health: 'On track', lastMessage: 'Could we move the launch review to Thursday? I’ve added the latest product notes to the folder.', messageTime: 'Today, 9:42 AM', nextCall: 'Today, 10:30 AM', waiting: 'us', waitingText: 'Send revised launch timeline', value: '$24,000', project: 'Brand refresh & launch', invoice: 'INV-2048 · $4,800 due', invoiceStatus: 'Due in 3 days' },
  { id: 'kinfield', name: 'Kinfield Health', initials: 'KH', color: 'lavender', contact: 'Marcus Lee', email: 'marcus@kinfield.health', phone: '+1 (212) 555-0144', tier: 'Project', health: 'Needs attention', lastMessage: 'The legal team has approved the copy. You can proceed with the next round.', messageTime: 'Yesterday, 4:18 PM', nextCall: 'Tomorrow, 2:00 PM', waiting: 'client', waitingText: 'Approve homepage direction', value: '$16,500', project: 'Website redesign', invoice: 'INV-2042 · $2,200 due', invoiceStatus: 'Overdue' },
  { id: 'fieldwork', name: 'Fieldwork Studio', initials: 'FS', color: 'mint', contact: 'Sam Rivera', email: 'sam@fieldwork.studio', phone: '+1 (646) 555-0190', tier: 'Retainer', health: 'On track', lastMessage: 'Thanks — the updated estimate looks good from our side.', messageTime: 'Mon, 3:06 PM', nextCall: 'Friday, 11:00 AM', waiting: 'us', waitingText: 'Share production schedule', value: '$9,800', project: 'Campaign production', invoice: 'INV-2051 · $1,650 due', invoiceStatus: 'Draft' },
];

export const attentionItems = [
  { id: 1, module: 'Projects', title: 'Launch timeline needs an update', detail: 'Northstar Coffee · Brand refresh', owner: 'You', due: 'Due today', status: 'Waiting on us', tone: 'amber', href: 'clients' },
  { id: 2, module: 'Finance', title: 'Invoice INV-2042 is overdue', detail: 'Kinfield Health · $2,200', owner: 'Finance', due: '4 days overdue', status: 'Needs action', tone: 'rose', href: 'finance' },
  { id: 3, module: 'Hiring', title: 'Review 3 shortlisted candidates', detail: 'Senior Product Designer', owner: 'You', due: 'Due today', status: 'Waiting on us', tone: 'amber', href: 'hiring' },
  { id: 4, module: 'Sales', title: 'Proposal awaiting client response', detail: 'Aster & Co. · Website scope', owner: 'Client', due: 'Sent yesterday', status: 'Waiting on client', tone: 'blue', href: 'sales' },
  { id: 5, module: 'Clients', title: 'Confirm Thursday review time', detail: 'Northstar Coffee · Olivia Chen', owner: 'Client', due: 'Today, 9:42 AM', status: 'Waiting on us', tone: 'amber', href: 'clients' },
];

export const projects = [
  { name: 'Brand refresh & launch', client: 'Northstar Coffee', lead: 'Ava Patel', progress: 78, due: 'Dec 23', status: 'In progress' },
  { name: 'Website redesign', client: 'Kinfield Health', lead: 'Noah Kim', progress: 54, due: 'Dec 29', status: 'In review' },
  { name: 'Campaign production', client: 'Fieldwork Studio', lead: 'Mia Chen', progress: 32, due: 'Jan 08', status: 'In progress' },
  { name: 'Q1 social toolkit', client: 'Aster & Co.', lead: 'Ava Patel', progress: 12, due: 'Jan 16', status: 'Planning' },
];

export const candidates = [
  { name: 'Jordan Blake', role: 'Senior Product Designer', stage: 'Portfolio review', rating: 'Strong fit', initials: 'JB' },
  { name: 'Priya Shah', role: 'Senior Product Designer', stage: 'Interview', rating: 'Strong fit', initials: 'PS' },
  { name: 'Elliot Park', role: 'Account Manager', stage: 'Screening', rating: 'Review', initials: 'EP' },
];

export const opportunities = [
  { company: 'Aster & Co.', contact: 'Nina Foster', value: '$18,000', stage: 'Proposal sent', probability: '70%' },
  { company: 'Goodkind Market', contact: 'Theo Martin', value: '$12,500', stage: 'Discovery', probability: '35%' },
  { company: 'Forma Living', contact: 'Lena Brooks', value: '$8,400', stage: 'Negotiation', probability: '85%' },
];
