import * as React from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';
import { cn } from '../../utils/cn';
import { Button } from '../Button';
import { Calendar } from '../Calendar';
import { TimePicker } from '../TimePicker';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '../Popover';

export interface DateTimePickerProps {
  date?: Date;
  onSelect?: (date: Date | undefined) => void;
  placeholder?: string;
  className?: string;
  disabled?: boolean;
  format24h?: boolean;
}

export function DateTimePicker({
  date,
  onSelect,
  placeholder = "Pick date and time",
  className,
  disabled,
  format24h,
}: DateTimePickerProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [internalDate, setInternalDate] = React.useState<Date | undefined>(date);

  React.useEffect(() => {
    setInternalDate(date);
  }, [date]);

  const handleDateSelect = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      if (internalDate) {
        selectedDate.setHours(internalDate.getHours());
        selectedDate.setMinutes(internalDate.getMinutes());
      } else {
        selectedDate.setHours(12);
        selectedDate.setMinutes(0);
      }
      setInternalDate(selectedDate);
      onSelect?.(selectedDate);
    } else {
      setInternalDate(undefined);
      onSelect?.(undefined);
    }
  };

  const handleTimeChange = (newDate: Date) => {
    setInternalDate(newDate);
    onSelect?.(newDate);
  };

  const displayFormat = format24h ? "PPP HH:mm" : "PPP p";

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outlined"
          disabled={disabled}
          className={cn(
            "w-full sm:w-[300px] justify-start text-left font-medium bg-white shadow-sm border-gray-300 hover:bg-gray-50 hover:text-gray-900 transition-all focus:ring-2 focus:ring-primary-500/20",
            !date && "text-gray-400 font-normal",
            className
          )}
        >
          <CalendarIcon className={cn("mr-3 h-4 w-4", date ? "text-primary-600" : "text-gray-400")} />
          {date ? format(date, displayFormat) : placeholder}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 rounded-2xl shadow-premium border-gray-100 overflow-hidden" align="start">
        <Calendar
          mode="single"
          selected={internalDate}
          onSelect={handleDateSelect as any}
        />
        <div className="p-3 border-t border-gray-100 flex items-center justify-between">
          <div className="flex items-center text-sm font-medium text-gray-500">
            <Clock className="w-4 h-4 mr-2" />
            Time
          </div>
          <TimePicker 
            date={internalDate || new Date(new Date().setHours(12,0,0,0))} 
            onChange={handleTimeChange} 
            format24h={format24h}
          />
        </div>
      </PopoverContent>
    </Popover>
  );
}
