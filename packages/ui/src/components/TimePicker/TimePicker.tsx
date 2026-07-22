import * as React from 'react';
import { cn } from '../../utils/cn';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../Select';

export interface TimePickerProps {
  date?: Date;
  onChange?: (date: Date) => void;
  className?: string;
  format24h?: boolean;
}

export function TimePicker({ date, onChange, className, format24h }: TimePickerProps) {
  const currentHour24 = date ? date.getHours() : 12;
  const currentHour12 = currentHour24 % 12 || 12;
  const currentMinute = date ? date.getMinutes() : 0;
  const currentAmpm = currentHour24 >= 12 ? 'PM' : 'AM';

  const [hour, setHour] = React.useState<string>(format24h ? currentHour24.toString() : currentHour12.toString());
  const [minute, setMinute] = React.useState<string>(currentMinute.toString().padStart(2, '0'));
  const [ampm, setAmpm] = React.useState<string>(currentAmpm);

  React.useEffect(() => {
    if (date) {
      const h24 = date.getHours();
      setHour(format24h ? h24.toString() : (h24 % 12 || 12).toString());
      setMinute(date.getMinutes().toString().padStart(2, '0'));
      setAmpm(h24 >= 12 ? 'PM' : 'AM');
    }
  }, [date, format24h]);

  const updateDate = (newHour: string, newMinute: string, newAmpm: string) => {
    let hours24 = parseInt(newHour, 10);
    if (!format24h) {
      if (newAmpm === 'PM' && hours24 < 12) hours24 += 12;
      if (newAmpm === 'AM' && hours24 === 12) hours24 = 0;
    }

    const newDate = date ? new Date(date) : new Date();
    newDate.setHours(hours24);
    newDate.setMinutes(parseInt(newMinute, 10));
    newDate.setSeconds(0);
    newDate.setMilliseconds(0);
    onChange?.(newDate);
  };

  const handleHourChange = (v: string) => {
    setHour(v);
    updateDate(v, minute, ampm);
  };

  const handleMinuteChange = (v: string) => {
    setMinute(v);
    updateDate(hour, v, ampm);
  };

  const handleAmpmChange = (v: string) => {
    setAmpm(v);
    updateDate(hour, minute, v);
  };

  const hourOptions = format24h 
    ? Array.from({ length: 24 }, (_, i) => i) 
    : Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className={cn("flex items-center p-1 border border-gray-200 bg-white rounded-lg shadow-sm w-fit focus-within:ring-2 focus-within:ring-primary-500 focus-within:border-primary-500 transition-all", className)}>
      <Select value={hour} onValueChange={handleHourChange}>
        <SelectTrigger className="w-[60px] text-center px-1 border-0 shadow-none focus:ring-0 focus:ring-offset-0 bg-transparent hover:bg-gray-50 text-base font-medium rounded-md">
          <SelectValue placeholder="HH" />
        </SelectTrigger>
        <SelectContent className="max-h-[200px] min-w-[60px]">
          {hourOptions.map((h) => (
            <SelectItem key={h} value={h.toString()} className="justify-center">
              {h.toString().padStart(2, '0')}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <span className="text-gray-400 font-bold mx-0.5 animate-pulse">:</span>
      <Select value={minute} onValueChange={handleMinuteChange}>
        <SelectTrigger className="w-[60px] text-center px-1 border-0 shadow-none focus:ring-0 focus:ring-offset-0 bg-transparent hover:bg-gray-50 text-base font-medium rounded-md">
          <SelectValue placeholder="MM" />
        </SelectTrigger>
        <SelectContent className="max-h-[200px] min-w-[60px]">
          {Array.from({ length: 60 }, (_, i) => i).map((m) => (
            <SelectItem key={m} value={m.toString().padStart(2, '0')} className="justify-center">
              {m.toString().padStart(2, '0')}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      
      {!format24h && (
        <>
          <div className="w-px h-6 bg-gray-200 mx-1" />
          <Select value={ampm} onValueChange={handleAmpmChange}>
            <SelectTrigger className="w-[65px] text-center px-1 border-0 shadow-none focus:ring-0 focus:ring-offset-0 bg-transparent hover:bg-gray-50 text-sm font-semibold text-primary-600 rounded-md uppercase">
              <SelectValue placeholder="AM" />
            </SelectTrigger>
            <SelectContent className="min-w-[65px]">
              <SelectItem value="AM" className="justify-center font-medium">AM</SelectItem>
              <SelectItem value="PM" className="justify-center font-medium">PM</SelectItem>
            </SelectContent>
          </Select>
        </>
      )}
    </div>
  );
}
