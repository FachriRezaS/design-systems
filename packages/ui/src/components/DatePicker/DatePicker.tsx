import * as React from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from '../Button';
import { Calendar } from '../Calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../Popover';

export interface DatePickerProps {
  date?: Date;
  onSelect?: (date: Date | undefined) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function DatePicker({
  date,
  onSelect,
  placeholder = "Pick a date",
  className,
  disabled,
}: DatePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outlined"
          disabled={disabled}
          className={cn(
            "w-full sm:w-[260px] justify-start text-left font-medium bg-white shadow-sm border-gray-300 hover:bg-gray-50 hover:text-gray-900 transition-all focus:ring-2 focus:ring-primary-500/20",
            !date && "text-gray-400 font-normal",
            className
          )}
        >
          <CalendarIcon className={cn("mr-3 h-4 w-4", date ? "text-primary-600" : "text-gray-400")} />
          {date ? format(date, "PPP") : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 rounded-2xl shadow-premium border-gray-100 overflow-hidden" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(selected) => {
            onSelect?.(selected as Date | undefined);
            if (selected) setIsOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
