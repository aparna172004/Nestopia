
import * as React from 'react';
import { addDays, format, startOfDay } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

export default function DatePickerWithRange({
  className,
  setDateRange,
}) {
  const [date, setDate] = React.useState({
    from: new Date(),
    to: addDays(new Date(), 5),
  });

  const today = startOfDay(new Date());

  React.useEffect(() => {
    if (!date?.from || !date?.to) {
      setDateRange({
        from: null,
        to: null,
      });
    } else {
      setDateRange(date);
    }
  }, [date, setDateRange]);

  const handleDateSelect = (selectedDate) => {
    if (!selectedDate) {
      setDate({
        from: null,
        to: null,
      });
      return;
    }

    // Start a new selection when no check-in date exists
    // or when both dates were already selected.
    if (!date?.from || date?.to) {
      setDate({
        from: selectedDate.from || selectedDate,
        to: selectedDate.to || null,
      });
      return;
    }

    // Complete the date range.
    setDate(selectedDate);
  };

  return (
    <div className={cn('grid w-full min-w-0 gap-2', className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant="outline"
            className={cn(
              'h-auto min-h-[56px] w-full min-w-0 justify-start rounded-xl border-0 bg-[#FFFDF8] px-3 py-3 text-left font-normal text-[#164B36] shadow-none hover:bg-[#F7F5EF]',
              !date?.from && 'text-gray-400'
            )}
          >
            <CalendarIcon className="mr-3 h-5 w-5 shrink-0 text-[#A17C43]" />

            <div className="min-w-0 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-[1.5px] text-[#A17C43]">
                Check-in / Check-out
              </p>

              <p className="mt-1 break-words text-sm font-semibold text-[#164B36]">
                {date?.from ? (
                  date.to ? (
                    <>
                      {format(date.from, 'dd MMM yyyy')}
                      {' – '}
                      {format(date.to, 'dd MMM yyyy')}
                    </>
                  ) : (
                    `${format(date.from, 'dd MMM yyyy')} – Select check-out`
                  )
                ) : (
                  'Select your dates'
                )}
              </p>
            </div>
          </Button>
        </PopoverTrigger>

        <PopoverContent
          className="w-[calc(100vw-2rem)] max-w-[350px] rounded-2xl border border-[#E8E1D2] bg-white p-2 shadow-xl sm:w-auto sm:p-3"
          align="center"
          side="bottom"
        >
          <div className="mb-3 rounded-xl bg-[#F7F5EF] px-3 py-3 sm:px-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#A17C43]">
              Plan your stay
            </p>

            <p className="mt-1 text-sm font-semibold text-[#164B36]">
              Choose your check-in and check-out dates
            </p>
          </div>

          <Calendar
            initialFocus
            mode="range"
            defaultMonth={date?.from || today}
            selected={date}
            onSelect={handleDateSelect}
            numberOfMonths={1}
            disabled={(day) => startOfDay(day) < today}
            className="mx-auto w-full rounded-xl"
            classNames={{
              months: 'flex flex-col space-y-4',
              month: 'w-full space-y-4',
              caption: 'flex justify-center pt-1 relative items-center',
              caption_label: 'text-sm font-bold text-[#164B36]',
              nav: 'flex items-center gap-1',
              nav_button:
                'h-7 w-7 rounded-lg border border-[#E8E1D2] bg-white text-[#164B36] hover:bg-[#EAF0EA]',
              nav_button_previous: 'absolute left-1',
              nav_button_next: 'absolute right-1',
              table: 'w-full border-collapse space-y-1',
              head_row: 'flex w-full',
              head_cell:
                'flex-1 rounded-md text-center text-xs font-medium text-gray-500',
              row: 'mt-2 flex w-full',
              cell:
                'relative h-9 min-w-0 flex-1 p-0 text-center text-sm focus-within:relative focus-within:z-20',
              day:
                'mx-auto h-9 w-9 rounded-lg p-0 font-medium text-[#164B36] hover:bg-[#EAF0EA]',
              day_selected:
                'bg-[#164B36] text-white hover:bg-[#0D3025] hover:text-white focus:bg-[#164B36] focus:text-white',
              day_today: 'border border-[#D6BC83] font-bold',
              day_outside: 'text-gray-300 opacity-50',
              day_disabled: 'text-gray-300 opacity-40',
              day_range_middle:
                'aria-selected:bg-[#EAF0EA] aria-selected:text-[#164B36]',
              day_hidden: 'invisible',
            }}
          />

          <p className="mt-3 border-t border-[#EEEAE0] pt-3 text-center text-xs text-gray-500">
            Past dates are unavailable for booking.
          </p>
        </PopoverContent>
      </Popover>
    </div>
  );
}
