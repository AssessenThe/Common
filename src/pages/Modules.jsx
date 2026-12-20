import { useMemo, useState } from 'react';
import { Search, Plus, ArrowUpRight, BriefcaseBusiness, Users, CircleDollarSign, UserRoundSearch, ChartNoAxesCombined } from 'lucide-react';
import { clients, projects, candidates, opportunities } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { Avatar, Button, Card, PageTitle, Status, EmptyState, FilterMenu } from '../components/common';
import FinanceView from '../features/finance/FinanceView';

const CONFIG = {
  projects: { title: 'Projects', desc: 'Track delivery, owners and progress across active work.', eyebrow: 'DELIVERY', icon: BriefcaseBusiness, filterKey: 'status' },
  clients: { title: 'Clients', desc: 'Every relationship, conversation and account in one place.', eyebrow: 'RELATIONSHIPS', icon: Users, filterKey: 'health' },
  finance: { title: 'Finance', desc: 'A clear view of cash flow, invoices and upcoming payments.', eyebrow: 'MONEY', icon: CircleDollarSign },
  hiring: { title: 'Hiring', desc: 'Keep candidates, interviews and open roles moving.', eyebrow: 'PEOPLE', icon: UserRoundSearch, filterKey: 'stage' },
  sales: { title: 'Sales', desc: 'Manage opportunities from first conversation to signed work.', eyebrow: 'GROWTH', icon: ChartNoAxesCombined, filterKey: 'stage' },
};

function getRows(type) {
  if (type === 'projects') return projects;
  if (type === 'clients') return clients;
  if (type === 'hiring') return candidates;
  if (type === 'sales') return opportunities;
  return [];
}

function ModuleSummary({ type }) {
  const values = {
    projects: ['12 active', '5 items', '4 delivered'],
    clients: ['28 active accounts', '5 items', '6 new conversations'],
    finance: ['$42,850 collected', '4 invoices', '92% collected'],
    hiring: ['3 open roles', '3 candidates', '2 interviews'],
    sales: ['$38,900 pipeline', '2 follow-ups', '3 proposals'],
  }[type];

  return (
    <div className="module-summary">
      {['Overview', 'Needs attention', 'This month'].map((label, index) => (
        <Card key={label}>
          <span>{label}</span><b>{values[index]}</b><small>{index === 0 ? 'Across your workspace' : index === 1 ? 'Review recommended' : 'Activity to date'}</small>
        </Card>
      ))}
    </div>
  );
}

function ModuleTable({ type, rows, filterKey }) {
  const { setActivePage, setSelectedClient } = useApp();
  if (type === 'projects') return (
    <table><thead><tr><th>PROJECT</th><th>CLIENT</th><th>OWNER</th><th>PROGRESS</th><th>STATUS</th><th>DUE DATE</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.name}><td><b>{row.name}</b></td><td>{row.client}</td><td><span className="owner-cell"><Avatar initials={row.lead.split(' ').map(part => part[0]).join('')} small />{row.lead}</span></td><td><div className="table-progress"><span>{row.progress}%</span><i><em style={{ width: `${row.progress}%` }} /></i></div></td><td><Status tone={row.status === 'In review' ? 'blue' : 'success'}>{row.status}</Status></td><td>{row.due}</td></tr>)}</tbody>
    </table>
  );
  if (type === 'clients') return (
    <table><thead><tr><th>CLIENT</th><th>CONTACT</th><th>TYPE</th><th>ACCOUNT HEALTH</th><th>NEXT STEP</th><th>VALUE</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.id} className="clickable-row" onClick={() => { setSelectedClient(row.id); setActivePage('client-call'); }}><td><span className="client-cell"><Avatar initials={row.initials} color={row.color} small /><b>{row.name}</b></span></td><td>{row.contact}</td><td>{row.tier}</td><td><Status tone={row.health === 'On track' ? 'success' : 'amber'}>{row.health}</Status></td><td>{row.waitingText}</td><td>{row.value}</td></tr>)}</tbody>
    </table>
  );
  if (type === 'hiring') return (
    <table><thead><tr><th>CANDIDATE</th><th>ROLE</th><th>STAGE</th><th>ASSESSMENT</th><th>NEXT STEP</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.name}><td><span className="client-cell"><Avatar initials={row.initials} small /><b>{row.name}</b></span></td><td>{row.role}</td><td>{row.stage}</td><td><Status tone={row.rating === 'Strong fit' ? 'success' : 'amber'}>{row.rating}</Status></td><td>Review profile <ArrowUpRight size={13} /></td></tr>)}</tbody>
    </table>
  );
  return (
    <table><thead><tr><th>OPPORTUNITY</th><th>CONTACT</th><th>VALUE</th><th>STAGE</th><th>WIN PROBABILITY</th></tr></thead>
      <tbody>{rows.map(row => <tr key={row.company}><td><b>{row.company}</b></td><td>{row.contact}</td><td>{row.value}</td><td><Status tone="blue">{row.stage}</Status></td><td>{row.probability}</td></tr>)}</tbody>
    </table>
  );
}

export default function ModulePage({ type }) {
  const config = CONFIG[type];
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const rows = getRows(type);
  const filterOptions = useMemo(() => [...new Set(rows.map(row => row[config.filterKey]).filter(Boolean))], [rows, config.filterKey]);
  const filteredRows = rows.filter(row => {
    const matchesQuery = JSON.stringify(row).toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === 'all' || row[config.filterKey] === statusFilter;
    return matchesQuery && matchesStatus;
  });

  return <>
    <PageTitle eyebrow={config.eyebrow} title={config.title} description={config.desc} action={<Button icon={Plus}>{type === 'clients' ? 'Add client' : type === 'projects' ? 'New project' : type === 'hiring' ? 'Add candidate' : type === 'sales' ? 'New opportunity' : 'Create invoice'}</Button>} />
    <ModuleSummary type={type} />
    {type === 'finance' ? <FinanceView /> : (
      <Card className="table-card">
        <div className="table-toolbar">
          <div className="table-tabs"><button className="selected">All {config.title}</button></div>
          <div className="table-actions">
            <label className="table-search"><Search size={15} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder={`Search ${config.title.toLowerCase()}…`} /></label>
            <FilterMenu fieldLabel={type === 'clients' ? 'Account health' : type === 'hiring' || type === 'sales' ? 'Stage' : 'Project status'} options={filterOptions} value={statusFilter} onChange={setStatusFilter} />
          </div>
        </div>
        <ModuleTable type={type} rows={filteredRows} filterKey={config.filterKey} />
        {filteredRows.length === 0 && <EmptyState title="No matching records" description="Try another search term or clear your filters." />}
      </Card>
    )}
  </>;
}
