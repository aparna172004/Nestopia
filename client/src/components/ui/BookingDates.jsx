
import { differenceInCalendarDays, format, isValid } from 'date-fns';
import { CalendarDays, Moon } from 'lucide-react';

const BookingDates = ({ booking, className = '' }) => {
  const checkIn = new Date(booking?.checkIn);
  const checkOut = new Date(booking?.checkOut);

  if (!isValid(checkIn) || !isValid(checkOut)) {
    return null;
  }

  const nights = differenceInCalendarDays(checkOut, checkIn);

  return (
    <div
      className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#164B36] ${className}`}
    >
      {/* Number of nights */}
      <div className="flex items-center gap-2 rounded-full bg-[#EAF0EA] px-3 py-2">
        <Moon size={17} className="shrink-0 text-[#A88A52]" />
        <span className="font-semibold">
          {nights} {nights === 1 ? 'night' : 'nights'}
        </span>
      </div>

      {/* Check-in date */}
      <div className="flex items-center gap-2">
        <CalendarDays size={17} className="shrink-0 text-[#A88A52]" />
        <span className="font-medium">
          {format(checkIn, 'dd-MM-yyyy')}
        </span>
      </div>

      <span className="font-semibold text-[#A88A52]">→</span>

      {/* Check-out date */}
      <div className="flex items-center gap-2">
        <CalendarDays size={17} className="shrink-0 text-[#A88A52]" />
        <span className="font-medium">
          {format(checkOut, 'dd-MM-yyyy')}
        </span>
      </div>
    </div>
  );
};

export default BookingDates;
