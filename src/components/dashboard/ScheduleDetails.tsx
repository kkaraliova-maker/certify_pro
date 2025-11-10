'use client';

import { format } from 'date-fns';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ClipboardCheck, FileText, CheckSquare } from 'lucide-react';
import { ScheduleItem } from './data';
import { Separator } from '../ui/separator';

const iconMap = {
  Lecture: BookOpen,
  Exam: ClipboardCheck,
  Exercise: FileText,
  Test: CheckSquare,
};

type ScheduleDetailsProps = {
  date: Date | undefined;
  events: ScheduleItem[];
};

export function ScheduleDetails({ date, events }: ScheduleDetailsProps) {
  return (
    <div className="pt-4">
      <h3 className="text-lg font-semibold mb-2">
        {date ? format(date, 'EEEE, MMMM do') : 'No date selected'}
      </h3>
      <Separator />
      <AnimatePresence>
        {events.length > 0 ? (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 space-y-3"
          >
            {events.map((event, index) => {
              const Icon = iconMap[event.type];
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3 p-3 rounded-lg bg-muted/50"
                >
                  <Icon className="h-5 w-5 text-primary" />
                  <div className="flex-1">
                    <p className="font-medium text-sm">{event.title}</p>
                    <p className="text-xs text-muted-foreground">{event.type}</p>
                  </div>
                  <span className="text-sm font-semibold">{event.time}</span>
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-muted-foreground pt-8"
          >
            <p>No events scheduled for this day.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
