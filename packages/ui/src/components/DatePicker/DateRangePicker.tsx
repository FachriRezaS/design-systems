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

export interface DateRange {
  from: Date | undefined;
  to?: Date | undefined;
}

export interface DateRangePickerProps {
  date?: DateRange;
  onSelect?: (date: DateRange | undefined) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
}

export function DateRangePicker({
  date,
  onSelect,
  placeholder = "Pick a date range",
  className,
  disabled,
}: DateRangePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          id="date"
          variant="outlined"
          disabled={disabled}
          className={cn(
            "w-full sm:w-[320px] justify-start text-left font-medium bg-white shadow-sm border-gray-300 hover:bg-gray-50 hover:text-gray-900 transition-all focus:ring-2 focus:ring-primary-500/20",
            !date && "text-gray-400 font-normal",
            className
          )}
        >
          <CalendarIcon className={cn("mr-3 h-4 w-4", date ? "text-primary-600" : "text-gray-400")} />
          {date?.from ? (
            date.to ? (
              <>
                {format(date.from, "LLL dd, y")} -{" "}
                {format(date.to, "LLL dd, y")}
              </>
            ) : (
              format(date.from, "LLL dd, y")
            )
          ) : (
            <span>{placeholder}</span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 rounded-2xl shadow-premium border-gray-100 overflow-hidden" align="start">
        <Calendar
          mode="range"
          defaultMonth={date?.from}
          selected={date as any}
          onSelect={(selected) => onSelect?.(selected as any)}
          numberOfMonths={2}
        />
      </PopoverContent>
    </Popover>
  );
}
