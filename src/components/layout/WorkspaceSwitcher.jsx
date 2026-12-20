import { ChevronDown } from 'lucide-react';

export default function WorkspaceSwitcher() {
  return (
    <button className="workspace-switch">
      <span className="workspace-avatar">N</span>
      <span className="workspace-copy"><b>Northstar Studio</b><small>Workspace</small></span>
      <ChevronDown size={15} />
    </button>
  );
}
