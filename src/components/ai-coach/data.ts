
import React from 'react';

export const stats = [
  {
    title: 'Lectures',
    status: 'Fully studied',
    value: 67,
    total: 120,
    color: 'bg-blue-100 dark:bg-blue-900',
    icon: 'LecturesIcon',
  },
  {
    title: 'Exams',
    status: 'Awaiting',
    value: 32,
    total: 70,
    color: 'bg-gray-100 dark:bg-gray-800',
    icon: 'ExamsIcon',
  },
  {
    title: 'Exercises',
    status: 'Postponed for later study',
    value: 11,
    total: 56,
    color: 'bg-yellow-100 dark-bg-yellow-900',
    icon: 'ExercisesIcon',
  },
  {
    title: 'Tests',
    status: 'Awaiting',
    value: 8,
    total: 18,
    color: 'bg-gray-100 dark:bg-gray-800',
    icon: 'TestsIcon',
  },
];

export const activityItems = [
  { time: '11:00', task: 'In simple terms' },
  { time: '13:00', task: 'One step closer to the goal' },
  { time: '15:00', task: 'It is easy!' },
  { time: '17:00', task: "Let's finish!" },
];

export const chatMessages = [
    {
        isMe: true,
        text: 'Can you give me some feedback on my practice essay about risk management?',
        time: '3:30 PM',
    },
    {
        isMe: false,
        text: "Of course! I'd be happy to. Please paste the essay here, and I can give you some pointers on clarity, structure, and how well it aligns with the certification topics.",
        time: '3:31 PM',
    },
    {
        isMe: true,
        text: 'Great, thanks! Here it is...',
        time: '3:32 PM',
    }
]

function LecturesIcon(props: React.SVGProps<SVGSVGElement>) {
  return React.createElement('svg', {
    ...props,
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, [
    React.createElement('path', { d: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20", key: 1 }),
    React.createElement('path', { d: "M6.5 2H20v15H6.5A2.5 2.5 0 0 1 4 14.5V4A2.5 2.5 0 0 1 6.5 2z", key: 2 })
  ]);
}

function ExamsIcon(props: React.SVGProps<SVGSVGElement>) {
  return React.createElement('svg', {
    ...props,
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, [
    React.createElement('path', { d: "m13.2 8.9-1.55 2.3-1.55-2.3a.94.94 0 0 1 1.55-1.4.94.94 0 0 1 1.55 1.4Z", key: 1 }),
    React.createElement('path', { d: "M2.99 12A9 9 0 0 0 12 21a9 9 0 0 0 9.01-9", key: 2 }),
    React.createElement('path', { d: "M12 3a9 9 0 0 0-9 9", key: 3 })
  ]);
}

function ExercisesIcon(props: React.SVGProps<SVGSVGElement>) {
  return React.createElement('svg', {
    ...props,
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, [
    React.createElement('path', { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", key: 1 }),
    React.createElement('polyline', { points: "14 2 14 8 20 8", key: 2 }),
    React.createElement('line', { x1: "16", y1: "13", x2: "8", y2: "13", key: 3 }),
    React.createElement('line', { x1: "16", y1: "17", x2: "8", y2: "17", key: 4 }),
    React.createElement('polyline', { points: "10 9 9 9 8 9", key: 5 })
  ]);
}

function TestsIcon(props: React.SVGProps<SVGSVGElement>) {
  return React.createElement('svg', {
    ...props,
    xmlns: "http://www.w3.org/2000/svg",
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, [
    React.createElement('path', { d: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z", key: 1 }),
    React.createElement('path', { d: "m9 12 2 2 4-4", key: 2 })
  ]);
}

export const icons = { LecturesIcon, ExamsIcon, ExercisesIcon, TestsIcon };

// Total: 120. Completed: 67, In Progress/Not Started: 53
export const lecturesData = [
    {
      semester: 'Semester 1: Foundations (15/30 Completed)',
      lectures: [
        ...Array.from({ length: 15 }, (_, i) => ({ title: `Introduction to Topic ${i + 1}`, status: 'completed' })),
        ...Array.from({ length: 15 }, (_, i) => ({ title: `Core Principles ${i + 1}`, status: 'not_started' })),
      ],
    },
    {
      semester: 'Semester 2: Core Knowledge Areas (22/40 Completed)',
      lectures: [
        ...Array.from({ length: 22 }, (_, i) => ({ title: `Integration Management ${i + 1}`, status: 'completed' })),
        { title: 'Scope Management Intro', status: 'in_progress' },
        ...Array.from({ length: 17 }, (_, i) => ({ title: `Schedule Management ${i + 1}`, status: 'not_started' })),
      ],
    },
    {
      semester: 'Semester 3: Advanced Topics (30/50 Completed)',
      lectures: [
         ...Array.from({ length: 30 }, (_, i) => ({ title: `Advanced Concept ${i + 1}`, status: 'completed' })),
         ...Array.from({ length: 20 }, (_, i) => ({ title: `Expert Topic ${i + 1}`, status: 'not_started' })),
      ]
    }
];
  
// Total: 70. Passed: 32, Awaiting: 38
export const examsData = {
    passed: Array.from({ length: 32 }, (_, i) => ({ title: `Midterm Exam ${i + 1}`, score: `${Math.floor(Math.random() * 20) + 80}%` })),
    awaiting: Array.from({ length: 38 }, (_, i) => ({ title: `Final Exam Prep ${i + 1}`, deadline: `2024-08-${(i % 30) + 1}` })),
};

// Total: 56. Passed: 11, Awaiting: 45
export const exercisesData = {
    passed: Array.from({ length: 11 }, (_, i) => ({ title: `Exercise ${i + 1}: WBS Creation`, score: `${Math.floor(Math.random() * 15) + 85}%` })),
    awaiting: Array.from({ length: 45 }, (_, i) => ({ title: `Exercise ${i + 12}: Stakeholder Analysis`, deadline: `2024-09-${(i % 30) + 1}` })),
};

// Total: 18. Passed: 8, Awaiting: 10
export const testsData = {
    passed: Array.from({ length: 8 }, (_, i) => ({ title: `Test ${i + 1}: Project Initiation`, score: `${Math.floor(Math.random() * 25) + 75}%` })),
    awaiting: Array.from({ length: 10 }, (_, i) => ({ title: `Test ${i + 9}: Scope and Schedule`, deadline: `2024-07-${(i % 12) + 18}` })),
};
