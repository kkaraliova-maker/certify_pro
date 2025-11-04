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
import { BookOpenCheck, Heart, Bookmark, AlertTriangle } from 'lucide-react';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';

const tabs = [
  'Management 101',
  'Project Management Professional',
  'Leadership and team development',
  'Diversity training',
];

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState('Management 101');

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
                  Chapter 12: Risk Management in Project Environments
                </h2>
              </div>
              <div className="prose max-w-none text-foreground dark:prose-invert">
                <p>
                  Risk management is a critical component of effective project
                  management. Every project, regardless of size or complexity,
                  is subject to uncertainty. Risk management provides a
                  structured approach for identifying, assessing, and responding
                  to potential threats and opportunities that may impact
                  project objectives.
                </p>
                <p>
                  In this chapter, we explore how project managers can build
                  resilience into their projects through proactive risk
                  identification, analysis, and mitigation strategies.
                </p>
                <h3 className="font-semibold mt-4">
                  12.1 Understanding Project Risk
                </h3>
                <p>
                  A risk is defined as an uncertain event or condition that, if
                  it occurs, has a positive or negative effect on at least one
                  project objective (such as scope, schedule, cost, or
                  quality). Risks can be:
                </p>
                <ul>
                  <li>
                    Threats, which have a negative impact (e.g., delays, cost
                    overruns, technical failures).
                  </li>
                  <li>
                    Or opportunities, which can lead to positive outcomes
                    (e.g., faster delivery, lower costs, improved stakeholder
                    engagement).
                  </li>
                </ul>
                <p>
                  It is important to distinguish risks from issues: risks are
                  potential events that have not yet occurred, while issues are
                  current problems that need to be addressed.
                </p>
                <h3 className="font-semibold mt-4">
                  12.2 Understanding Risk Management
                </h3>
                <p>
                  The risk management process typically involves a series of
                  structured steps that help project teams proactively address
                  uncertainties. These steps include:
                </p>
                <ul>
                  <li>
                    <strong>Risk Identification:</strong> This step involves
                    systematically identifying potential risks that could affect
                    the project. Techniques such as brainstorming, expert
                    interviews, checklists, and assumption analysis are
                    commonly used.
                  </li>
                </ul>
              </div>
            </div>
            <div className="relative space-y-4">
              <Separator orientation="vertical" className="absolute left-0 h-full hidden lg:block -ml-4" />
              <Image
                src="https://picsum.photos/seed/rainy-work/600/800"
                alt="Illustration of a person working on a laptop in a stylized outdoor setting with rain."
                width={600}
                height={800}
                className="rounded-lg object-cover w-full h-auto"
                data-ai-hint="man working rainy"
              />
              <div className="relative mt-[-4rem]">
                 <div className="absolute bottom-12 right-4 flex items-end">
                    <div className="bg-blue-500 text-white p-3 rounded-lg rounded-br-none shadow-lg max-w-xs">
                        <p className="font-bold text-sm">Only 2 tasks left to get a new achievement!</p>
                    </div>
                 </div>
                 <Image 
                    src="https://storage.googleapis.com/stabl-media/misc/raccoon.png" 
                    alt="Raccoon mascot"
                    width={120}
                    height={120}
                    className="absolute bottom-0 right-0"
                 />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
