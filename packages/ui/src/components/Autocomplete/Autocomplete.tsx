import * as React from 'react';
import { cn } from '../../utils/cn';
import { Input } from '../Input';
import { useOnClickOutside } from '../../hooks/useOnClickOutside';

export interface AutocompleteProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'size'> {
  size?: 'sm' | 'md' | 'lg';
  options: { label: string; value: string }[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
}

export const Autocomplete = React.forwardRef<HTMLInputElement, AutocompleteProps>(
  ({ options, value, onChange, placeholder, className, ...props }, ref) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const [search, setSearch] = React.useState('');
    const containerRef = React.useRef<HTMLDivElement>(null);

    useOnClickOutside(containerRef, () => setIsOpen(false));

    // Handle controlled vs uncontrolled search display
    React.useEffect(() => {
      const selectedOption = options.find((opt) => opt.value === value);
      if (selectedOption && !isOpen) {
        setSearch(selectedOption.label);
      }
    }, [value, options, isOpen]);

    const filteredOptions = options.filter((opt) =>
      opt.label.toLowerCase().includes(search.toLowerCase())
    );

    const handleSelect = (val: string, label: string) => {
      setSearch(label);
      setIsOpen(false);
      if (onChange) onChange(val);
    };

    return (
      <div className={cn("relative w-full", className)} ref={containerRef}>
        <Input
          ref={ref}
          type="text"
          value={search}
          placeholder={placeholder}
          onChange={(e) => {
            setSearch(e.target.value);
            setIsOpen(true);
            if (onChange && e.target.value === '') onChange(''); // Clear value if cleared
          }}
          onFocus={() => setIsOpen(true)}
          {...props}
        />
        {isOpen && filteredOptions.length > 0 && (
          <ul className="absolute z-50 mt-1 max-h-60 w-full overflow-auto rounded-md border border-gray-200 bg-white py-1 text-sm shadow-md animate-in fade-in-0 zoom-in-95">
            {filteredOptions.map((option) => (
              <li
                key={option.value}
                onClick={() => handleSelect(option.value, option.label)}
                className="relative cursor-pointer select-none py-2 pl-3 pr-9 text-gray-900 hover:bg-primary-50 hover:text-primary-900"
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
        {isOpen && filteredOptions.length === 0 && (
          <div className="absolute z-50 mt-1 w-full rounded-md border border-gray-200 bg-white py-2 px-3 text-sm text-gray-500 shadow-md">
            No results found.
          </div>
        )}
      </div>
    );
  }
);
Autocomplete.displayName = 'Autocomplete';
