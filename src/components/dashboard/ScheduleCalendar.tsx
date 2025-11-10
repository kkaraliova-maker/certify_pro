'use client';

import { Calendar } from '@/components/ui/calendar';
import { scheduleData } from './data';
import { parseISO } from 'date-fns';

type ScheduleCalendarProps = {
    selected: Date | undefined;
    onSelect: (date: Date | undefined) => void;
}

export function ScheduleCalendar({ selected, onSelect }: ScheduleCalendarProps) {
  const eventDates = Object.keys(scheduleData).map(dateStr => parseISO(dateStr));

  return (
    <div className="flex justify-center">
      <Calendar
        mode="single"
        selected={selected}
        onSelect={onSelect}
        className="rounded-md border"
        modifiers={{
            events: eventDates
        }}
        modifiersStyles={{
            events: {
                color: 'hsl(var(--primary-foreground))',
                backgroundColor: 'hsl(var(--primary))'
            }
        }}
      />
    </div>
  );
}
