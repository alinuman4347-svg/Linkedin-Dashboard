import { Search } from 'lucide-react';

export default function SearchInput({ value, onChange, placeholder, style }) {
  return (
    <div className="search-input" style={style}>
      <Search size={15} strokeWidth={2} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}
