import Breadcrumbs from './layout/Breadcrumbs';
import SearchTrigger from './layout/SearchTrigger';
import NotificationButton from './layout/NotificationButton';
import ThemeToggle from './layout/ThemeToggle';

export default function Topbar({ onMenu }) {
  return (
    <header className="topbar">
      <Breadcrumbs onMenu={onMenu} />
      <div className="top-actions">
        <SearchTrigger />
        <ThemeToggle />
        <NotificationButton />
        <span className="top-avatar">AM</span>
      </div>
    </header>
  );
}
