import * as React from 'react';
import { cn } from '../../utils/cn';
import { X } from 'lucide-react';

export interface TagInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  maxTags?: number;
}

export const TagInput = React.forwardRef<HTMLInputElement, TagInputProps>(
  ({ tags, onChange, placeholder = "Add a tag...", maxTags, className, ...props }, ref) => {
    const [inputValue, setInputValue] = React.useState('');

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        const newTag = inputValue.trim();
        if (newTag && !tags.includes(newTag) && (!maxTags || tags.length < maxTags)) {
          onChange([...tags, newTag]);
          setInputValue('');
        }
      } else if (e.key === 'Backspace' && inputValue === '' && tags.length > 0) {
        // Remove last tag on backspace if input is empty
        onChange(tags.slice(0, -1));
      }
    };

    const removeTag = (tagToRemove: string) => {
      onChange(tags.filter((tag) => tag !== tagToRemove));
    };

    return (
      <div
        className={cn(
          "flex min-h-10 w-full flex-wrap items-center gap-2 rounded-md border border-gray-300 bg-transparent px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-transparent",
          className
        )}
      >
        {tags.map((tag) => (
          <span
            key={tag}
            className="flex items-center gap-1 rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-900"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(tag)}
              className="rounded-full p-0.5 hover:bg-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          ref={ref}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={maxTags && tags.length >= maxTags ? '' : placeholder}
          disabled={maxTags ? tags.length >= maxTags : false}
          className="flex-1 bg-transparent outline-none placeholder:text-gray-400 min-w-[120px]"
          {...props}
        />
      </div>
    );
  }
);
TagInput.displayName = 'TagInput';
