'use client';

import { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';

export function ScheduleCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  // Example dates for classes/deadlines
  const eventDates = [
    new Date(new Date().setDate(new Date().getDate() + 2)),
    new Date(new Date().setDate(new Date().getDate() + 5)),
    new Date(new Date().setDate(new Date().getDate() + 10)),
    new Date(new Date().setDate(new Date().getDate() - 3)),
  ];

  return (
    <div className="flex justify-center">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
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
