import { format } from 'date-fns';

export type ScheduleItem = {
    type: 'Lecture' | 'Exam' | 'Exercise' | 'Test';
    title: string;
    time: string;
}

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const dayAfter = new Date(today);
dayAfter.setDate(dayAfter.getDate() + 2);
const dayAfterThat = new Date(today);
dayAfterThat.setDate(dayAfterThat.getDate() + 3);


export const scheduleData: { [key: string]: ScheduleItem[] } = {
  [format(today, 'yyyy-MM-dd')]: [
    { type: 'Lecture', title: 'Intro to Risk Management', time: '10:00 AM' },
    { type: 'Exercise', title: 'Stakeholder Analysis', time: '2:00 PM' },
  ],
  [format(tomorrow, 'yyyy-MM-dd')]: [
    { type: 'Test', title: 'Quiz on Week 1 Concepts', time: '11:00 AM' },
  ],
  [format(dayAfter, 'yyyy-MM-dd')]: [
    { type: 'Lecture', title: 'Quantitative Risk Analysis', time: '9:00 AM' },
    { type: 'Exam', title: 'Mid-term Practice Exam', time: '1:00 PM' },
    { type: 'Exercise', title: 'Create a Risk Register', time: '4:00 PM' },
  ],
  [format(dayAfterThat, 'yyyy-MM-dd')]: [
     { type: 'Lecture', title: 'Advanced Schedule Management', time: '1:00 PM' },
  ]
};
