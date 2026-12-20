import { ChevronRight, Menu } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const PAGE_LABELS = {
  home: 'Home', 'design-system': 'Design system', projects: 'Projects', clients: 'Clients',
  finance: 'Finance', hiring: 'Hiring', sales: 'Sales', 'client-call': 'Client briefing',
};

export default function Breadcrumbs({ onMenu }) {
  const { activePage } = useApp();
  return (
    <div className="crumbs">
      <button className="icon-button menu-button" onClick={onMenu} aria-label="Open navigation"><Menu size={19} /></button>
      <span>Workspace</span><ChevronRight size={14} /><b>{PAGE_LABELS[activePage] || 'Home'}</b>
    </div>
  );
}
