'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpenCheck, Heart, Bookmark } from 'lucide-react';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';

const tabs = [
  'Management 101',
  'Project Management Professional',
  'Leadership and team development',
  'Diversity training',
];

const libraryContent = {
  'Management 101': {
    title: 'Chapter 5: Core Principles of Management',
    content: [
      {
        type: 'paragraph',
        text: 'Effective management is the cornerstone of a successful organization. It involves planning, organizing, leading, and controlling resources to achieve specific goals. This chapter introduces the fundamental principles that guide managers in their day-to-day responsibilities.',
      },
      {
        type: 'h3',
        text: '5.1 The Four Functions of Management',
      },
      {
        type: 'ul',
        items: [
          'Planning: Defining goals, establishing strategies, and developing plans to coordinate activities.',
          'Organizing: Determining what needs to be done, how it will be done, and who is to do it.',
          'Leading: Motivating, leading, and any other actions involved in dealing with people.',
          'Controlling: Monitoring activities to ensure they are accomplished as planned.',
        ],
      },
    ],
    image: 'https://picsum.photos/seed/business-strategy/600/800',
    imageHint: 'business strategy',
  },
  'Project Management Professional': {
    title: 'Chapter 12: Risk Management in Project Environments',
    content: [
      {
        type: 'paragraph',
        text: 'Risk management is a critical component of effective project management. Every project, regardless of size or complexity, is subject to uncertainty. Risk management provides a structured approach for identifying, assessing, and responding to potential threats and opportunities that may impact project objectives.',
      },
      {
        type: 'paragraph',
        text: 'In this chapter, we explore how project managers can build resilience into their projects through proactive risk identification, analysis, and mitigation strategies.',
      },
      {
        type: 'h3',
        text: '12.1 Understanding Project Risk',
      },
      {
        type: 'paragraph',
        text: 'A risk is defined as an uncertain event or condition that, if it occurs, has a positive or negative effect on at least one project objective (such as scope, schedule, cost, or quality).',
      },
      {
        type: 'ul',
        items: [
          'Threats, which have a negative impact (e.g., delays, cost overruns, technical failures).',
          'Or opportunities, which can lead to positive outcomes (e.g., faster delivery, lower costs, improved stakeholder engagement).',
        ],
      },
    ],
    image: 'https://picsum.photos/seed/gantt-chart/600/800',
    imageHint: 'gantt chart',
  },
  'Leadership and team development': {
    title: 'Chapter 8: Developing High-Performing Teams',
    content: [
      {
        type: 'paragraph',
        text: 'Leadership is the art of motivating a group of people to act towards achieving a common goal. In a business setting, this can mean directing workers and colleagues with a strategy to meet the company\'s needs.',
      },
      {
        type: 'h3',
        text: '8.1 Styles of Leadership',
      },
      {
        type: 'paragraph',
        text: 'Different situations call for different styles of leadership. Autocratic, democratic, and laissez-faire are three common styles, each with its own set of strengths and weaknesses.',
      },
    ],
    image: 'https://picsum.photos/seed/team-collaboration/600/800',
    imageHint: 'team collaboration',
  },
  'Diversity training': {
    title: 'Chapter 3: The Importance of a Diverse Workforce',
    content: [
      {
        type: 'paragraph',
        text: 'Diversity in the workplace refers to a workforce that is made up of people with different ages, cultural backgrounds, genders, physical abilities and disabilities, religions, and sexual orientations.',
      },
      {
        type: 'h3',
        text: '3.1 Benefits of Diversity',
      },
      {
        type: 'ul',
        items: [
          'Increased creativity and innovation.',
          'Improved employee engagement and retention.',
          'Better decision-making and problem-solving.',
          'Enhanced company reputation.',
        ],
      },
    ],
    image: 'https://picsum.photos/seed/inclusive-workplace/600/800',
    imageHint: 'inclusive workplace',
  },
};

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState('Project Management Professional');
  const activeContent = libraryContent[activeTab as keyof typeof libraryContent];


  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Library
        </h1>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="icon">
            <Heart className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon">
            <Bookmark className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <Button
            key={tab}
            variant={activeTab === tab ? 'default' : 'ghost'}
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
              activeTab === tab
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80'
            }`}
          >
            {tab}
          </Button>
        ))}
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-4">
                <BookOpenCheck className="h-8 w-8 text-primary" />
                <h2 className="text-2xl font-bold tracking-tight">
                  {activeContent.title}
                </h2>
              </div>
              <div className="prose max-w-none text-foreground dark:prose-invert">
                {activeContent.content.map((item, index) => {
                  if (item.type === 'paragraph') {
                    return <p key={index}>{item.text}</p>;
                  }
                  if (item.type === 'h3') {
                    return <h3 key={index} className="font-semibold mt-4">{item.text}</h3>;
                  }
                  if (item.type === 'ul') {
                    return (
                      <ul key={index}>
                        {item.items.map((li, i) => <li key={i}>{li}</li>)}
                      </ul>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
            <div className="relative space-y-4">
              <Separator orientation="vertical" className="absolute left-0 h-full hidden lg:block -ml-4" />
              <Image
                src={activeContent.image}
                alt={activeContent.title}
                width={600}
                height={800}
                className="rounded-lg object-cover w-full h-auto"
                data-ai-hint={activeContent.imageHint}
              />
              <div className="relative mt-[-4rem]">
                 <div className="absolute bottom-12 right-4 flex items-end">
                    <div className="bg-blue-500 text-white p-3 rounded-lg rounded-br-none shadow-lg max-w-xs">
                        <p className="font-bold text-sm">Only 2 tasks left to get a new achievement!</p>
                    </div>
                 </div>
                 <Image 
                    src="/images/raccoon.png"
                    alt="Raccoon mascot"
                    width={120}
                    height={120}
                    className="absolute bottom-0 right-0"
                    data-ai-hint="mascot animal"
                 />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
