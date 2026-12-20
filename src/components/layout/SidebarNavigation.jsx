import { Home, Palette } from 'lucide-react';
import { modules } from '../../data/mockData';
import NavigationItem from './NavigationItem';

export default function SidebarNavigation({ activePage, role, onNavigate }) {
  const visibleModules = role === 'editor' ? ['projects', 'clients'] : modules.map(module => module.id);
  const moduleItems = visibleModules.map(id => modules.find(module => module.id === id));

  return (
    <nav aria-label="Main navigation">
      <div className="nav-label">WORKSPACE</div>
      <NavigationItem id="home" label="Home" icon={<Home size={17} />} active={activePage === 'home'} onClick={() => onNavigate('home')} />
      {moduleItems.map(module => (
        <NavigationItem key={module.id} id={module.id} label={module.label}
          icon={<span className="module-icon">{module.icon}</span>}
          active={activePage === module.id} onClick={() => onNavigate(module.id)} />
      ))}
      <div className="nav-label tools-label">PREFERENCES</div>
      <NavigationItem id="design-system" label="Design system" icon={<Palette size={17} />}
        active={activePage === 'design-system'} onClick={() => onNavigate('design-system')} />
    </nav>
  );
}
