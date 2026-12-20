import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import Sidebar from '../Sidebar';
import Topbar from '../Topbar';
import Home from '../../pages/Home';
import ClientCall from '../../pages/ClientCall';
import ModulePage from '../../pages/Modules';
import DesignSystem from '../../pages/DesignSystem';

const ADMIN_PAGES = ['projects', 'clients', 'finance', 'hiring', 'sales'];
const EDITOR_PAGES = ['projects', 'clients'];

export default function Workspace() {
  const { activePage, role } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const allowedPages = role === 'editor' ? EDITOR_PAGES : ADMIN_PAGES;
  const page = ['home', 'design-system', 'client-call', ...allowedPages].includes(activePage)
    ? activePage
    : 'home';

  function renderPage() {
    if (page === 'home') return <Home />;
    if (page === 'client-call') return <ClientCall />;
    if (page === 'design-system') return <DesignSystem />;
    return <ModulePage type={page} />;
  }

  return (
    <div className="app-shell">
      <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="main-shell">
        <Topbar onMenu={() => setMenuOpen(true)} />
        <main className="page-content">{renderPage()}</main>
        <footer className="footer">
          <span>© 2026 Common workspace</span>
          <span>Made for teams that do good work.</span>
        </footer>
      </div>
    </div>
  );
}
