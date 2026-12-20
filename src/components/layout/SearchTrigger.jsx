import { Search } from 'lucide-react';

export default function SearchTrigger() {
  return <button className="search-trigger"><Search size={15} /><span>Search anything</span><kbd>⌘ K</kbd></button>;
}
