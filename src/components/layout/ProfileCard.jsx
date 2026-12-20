import { Settings } from 'lucide-react';

export default function ProfileCard() {
  return (
    <div className="profile-row">
      <span className="profile-avatar">AM</span>
      <div><b>Alex Morgan</b><small>Studio admin</small></div>
      <Settings size={16} />
    </div>
  );
}
