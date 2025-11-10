'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import {
  BookOpen,
  ClipboardCheck,
  Lightbulb,
  Video,
  Calendar,
} from 'lucide-react';
import { format } from 'date-fns';

const planData = [
  {
    week: 'Week 1-2: Foundation Building',
    focus: 'Understanding Core Concepts',
    tasks: [
      {
        id: 'w1-t1',
        title: 'Complete "Intro to Project Management" course',
        type: 'course',
        completed: true,
        dueDate: new Date(new Date().setDate(new Date().getDate() - 5)),
      },
      {
        id: 'w1-t2',
        title: 'Watch video series on Agile methodologies',
        type: 'video',
        completed: true,
        dueDate: new Date(new Date().setDate(new Date().getDate() - 2)),
      },
      {
        id: 'w1-t3',
        title: 'Review key terms and definitions',
        type: 'review',
        completed: false,
        dueDate: new Date(),
      },
    ],
  },
  {
    week: 'Week 3-4: Deep Dive & Application',
    focus: 'Applying Knowledge to Scenarios',
    tasks: [
      {
        id: 'w2-t1',
        title: 'Practice Exam 1: Identify knowledge gaps',
        type: 'exam',
        completed: false,
        dueDate: new Date(new Date().setDate(new Date().getDate() + 7)),
      },
      {
        id: 'w2-t2',
        title: 'Read "A Guide to the Project Management Body of Knowledge"',
        type: 'course',
        completed: false,
        dueDate: new Date(new Date().setDate(new Date().getDate() + 10)),
      },
      {
        id: 'w2-t3',
        title: 'Analyze case study on project failure and recovery',
        type: 'review',
        completed: false,
        dueDate: new Date(new Date().setDate(new Date().getDate() + 14)),
      },
    ],
  },
  {
    week: 'Week 5-6: Exam Preparation',
    focus: 'Intensive Review and Practice',
    tasks: [
        {
            id: 'w3-t1',
            title: 'Take two full-length mock exams',
            type: 'exam',
            completed: false,
            dueDate: new Date(new Date().setDate(new Date().getDate() + 21)),
        },
        {
            id: 'w3-t2',
            title: 'Focus on weak areas identified in mock exams',
            type: 'review',
            completed: false,
            dueDate: new Date(new Date().setDate(new Date().getDate() + 25)),
        },
        {
            id: 'w3-t3',
            title: 'Final review of all notes and materials',
            type: 'course',
            completed: false,
            dueDate: new Date(new Date().setDate(new Date().getDate() + 30)),
        }
    ]
  }
];

const icons: { [key: string]: React.ElementType } = {
  course: BookOpen,
  video: Video,
  review: Lightbulb,
  exam: ClipboardCheck,
};

export function PrepPlan() {
  return (
    <Accordion type="single" defaultValue="item-0" collapsible>
      {planData.map((week, index) => (
        <AccordionItem key={index} value={`item-${index}`}>
          <AccordionTrigger>
            <div className="flex flex-col items-start text-left">
              <span className="font-semibold">{week.week}</span>
              <span className="text-sm text-muted-foreground">
                Focus: {week.focus}
              </span>
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <ul className="space-y-4 pl-2">
              {week.tasks.map((task) => {
                const Icon = icons[task.type];
                return (
                  <li key={task.id} className="flex items-start gap-4">
                    <Checkbox
                      id={task.id}
                      checked={task.completed}
                      className="mt-1"
                    />
                    <div className="grid gap-1.5">
                      <div className="flex flex-col">
                        <label
                          htmlFor={task.id}
                          className={`font-medium leading-none ${
                            task.completed
                              ? 'line-through text-muted-foreground'
                              : ''
                          }`}
                        >
                          {task.title}
                        </label>
                        <div className="flex items-center text-xs text-muted-foreground mt-1">
                          <Calendar className="mr-1 h-3 w-3" />
                          Due: {format(task.dueDate, 'MMM dd, yyyy')}
                        </div>
                      </div>
                      <Badge
                        variant="outline"
                        className="w-fit"
                      >
                        <Icon className="mr-1 h-3 w-3" />
                        {task.type.charAt(0).toUpperCase() + task.type.slice(1)}
                      </Badge>
                    </div>
                  </li>
                );
              })}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
