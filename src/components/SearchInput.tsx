// src/components/SearchInput.tsx
import { Search } from "lucide-react";

interface SearchInputProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

function SearchInput({ id, value, onChange, placeholder = "Rechercher…" }: SearchInputProps) {
  return (
    <div className="relative w-full">
      <label htmlFor={id} className="sr-only">{placeholder}</label>
      <Search size={18} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-outline" aria-hidden="true" />
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="field pl-10"
      />
    </div>
  );
}
export default SearchInput;
