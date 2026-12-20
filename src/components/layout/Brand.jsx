import { X } from 'lucide-react';

export default function Brand({ onClose }) {
  return (
    <div className="brand-row">
      <div className="brand-mark">c.</div>
      <span className="brand-name">common<span>.</span></span>
      <button className="icon-button mobile-close" onClick={onClose} aria-label="Close navigation"><X size={18} /></button>
    </div>
  );
}
