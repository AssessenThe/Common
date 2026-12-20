import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Card, Status, FilterMenu } from '../../components/common';

const invoices = [
  { id: 'INV-2048', client: 'Northstar Coffee', amount: '$4,800', status: 'Due soon' },
  { id: 'INV-2042', client: 'Kinfield Health', amount: '$2,200', status: 'Overdue' },
  { id: 'INV-2039', client: 'Aster & Co.', amount: '$3,600', status: 'Paid' },
];

function InvoiceRow({ invoice }) {
  const tone = invoice.status === 'Paid' ? 'success' : invoice.status === 'Overdue' ? 'rose' : 'amber';
  return <div className="invoice-row"><div><b>{invoice.id}</b><small>{invoice.client}</small></div><strong>{invoice.amount}</strong><Status tone={tone}>{invoice.status}</Status></div>;
}

function ReceivablesCard() {
  return <Card><div className="eyebrow">ACCOUNTS RECEIVABLE</div><h2>$18,650</h2><p className="muted">Outstanding across 8 invoices</p><div className="finance-bar"><i /></div><div className="finance-legend"><span>Paid <b>$42,850</b></span><span>Outstanding <b>$18,650</b></span></div></Card>;
}

function RecentInvoicesCard() {
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('all');
  const statuses = useMemo(() => [...new Set(invoices.map(invoice => invoice.status))], []);
  const filtered = invoices.filter(invoice => {
    const matchesQuery = `${invoice.id} ${invoice.client}`.toLowerCase().includes(query.toLowerCase());
    return matchesQuery && (status === 'all' || invoice.status === status);
  });

  return (
    <Card>
      <div className="finance-invoice-heading"><div className="eyebrow">RECENT INVOICES</div><FilterMenu options={statuses} value={status} onChange={setStatus} /></div>
      <label className="table-search finance-search"><Search size={14} /><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search invoices…" /></label>
      {filtered.map(invoice => <InvoiceRow key={invoice.id} invoice={invoice} />)}
      {filtered.length === 0 && <p className="finance-no-results">No invoices match these filters.</p>}
    </Card>
  );
}

export default function FinanceView() {
  return <div className="finance-grid"><ReceivablesCard /><RecentInvoicesCard /></div>;
}
