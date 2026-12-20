import { useState } from 'react';
import { Filter, RotateCcw } from 'lucide-react';

export default function FilterMenu({ label = 'Filter', fieldLabel = 'Status', options = [], value = 'all', onChange }) {
  const [open, setOpen] = useState(false);
  const active = value !== 'all';

  return (
    <div className="filter-menu-wrap">
      <button
        type="button"
        className={`filter-button ${active ? 'is-filtered' : ''}`}
        onClick={() => setOpen(current => !current)}
        aria-expanded={open}
      >
        <Filter size={15} /> {label}{active ? <span className="filter-count">1</span> : null}
      </button>
      {open && (
        <div className="filter-popover">
          <div className="filter-popover-head">
            <strong>Filter records</strong>
            <button type="button" className="filter-reset" onClick={() => onChange('all')}>
              <RotateCcw size={12} /> Reset
            </button>
          </div>
          <label className="filter-field">
            <span>{fieldLabel}</span>
            <select value={value} onChange={event => onChange(event.target.value)}>
              <option value="all">All statuses</option>
              {options.map(option => <option value={option} key={option}>{option}</option>)}
            </select>
          </label>
          <button type="button" className="filter-done" onClick={() => setOpen(false)}>Done</button>
        </div>
      )}
    </div>
  );
}
