import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import { buttonVariants } from '../Button';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

export function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-4 sm:p-5 bg-white text-gray-900 font-sans shadow-md sm:rounded-3xl border border-gray-100 w-fit', className)}
      classNames={{
        months: 'flex flex-col sm:flex-row gap-8',
        month: 'space-y-5',
        month_caption: 'flex justify-center pt-1 relative items-center',
        caption_label: 'text-base font-bold text-gray-900',
        nav: 'space-x-2 flex items-center',
        button_previous: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-8 w-8 bg-transparent p-0 text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors rounded-full absolute left-1 z-10'
        ),
        button_next: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-8 w-8 bg-transparent p-0 text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors rounded-full absolute right-1 z-10'
        ),
        month_grid: 'w-full border-collapse',
        weekdays: 'flex w-full mb-3',
        weekday: 'text-gray-400 w-10 font-semibold text-[0.75rem] uppercase tracking-widest text-center',
        week: 'flex w-full mt-1.5',
        day: 'h-10 w-10 text-center text-sm p-0 relative [&:has([aria-selected].day-range-end)]:rounded-r-full [&:has([aria-selected].day-outside)]:bg-gray-50 [&:has([aria-selected])]:bg-primary-50 first:[&:has([aria-selected])]:rounded-l-full last:[&:has([aria-selected])]:rounded-r-full focus-within:relative focus-within:z-20',
        day_button: cn(
          buttonVariants({ variant: 'ghost' }),
          'h-10 w-10 p-0 font-medium aria-selected:opacity-100 hover:bg-gray-100 hover:text-gray-900 rounded-full transition-all'
        ),
        range_end: 'day-range-end',
        selected:
          'bg-primary-600 text-white hover:bg-primary-700 hover:text-white focus:bg-primary-700 focus:text-white rounded-full font-semibold shadow-md',
        today: 'bg-primary-50 text-primary-600 font-bold',
        outside:
          'day-outside text-gray-300 opacity-50 aria-selected:bg-gray-50 aria-selected:text-gray-400 aria-selected:opacity-30',
        disabled: 'text-gray-300 opacity-50 cursor-not-allowed hover:bg-transparent',
        range_middle: 'aria-selected:bg-primary-50 aria-selected:text-primary-900 rounded-none',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) => orientation === 'left' ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />
      }}
      {...props}
    />
  );
}
Calendar.displayName = 'Calendar';
