import { useApp } from '../context/AppContext';
import Brand from './layout/Brand';
import WorkspaceSwitcher from './layout/WorkspaceSwitcher';
import SidebarNavigation from './layout/SidebarNavigation';
import RoleSwitcher from './layout/RoleSwitcher';
import ProfileCard from './layout/ProfileCard';

export default function Sidebar({ open, onClose }) {
  const { activePage, setActivePage, role, setRole } = useApp();

  function navigate(page) {
    setActivePage(page);
    onClose?.();
  }

  function changeRole(nextRole) {
    setRole(nextRole);
    setActivePage('home');
  }

  return (
    <>
      <div className={`sidebar-scrim ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <Brand onClose={onClose} />
        <WorkspaceSwitcher />
        <SidebarNavigation activePage={activePage} role={role} onNavigate={navigate} />
        <div className="sidebar-bottom">
          <RoleSwitcher role={role} onChange={changeRole} />
          <ProfileCard />
        </div>
      </aside>
    </>
  );
}
