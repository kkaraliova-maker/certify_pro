import { Bell, HelpCircle, MessageCircle, Paperclip, Send, Smile } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ActivityChart } from '@/components/ai-coach/ActivityChart';
import { SkillsChart } from '@/components/ai-coach/SkillsChart';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Input } from '@/components/ui/input';

const stats = [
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
    color: 'bg-yellow-100 dark:bg-yellow-900',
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

const activityItems = [
  { time: '11:00', task: 'In simple terms' },
  { time: '13:00', task: 'One step closer to the goal' },
  { time: '15:00', task: 'It is easy!' },
  { time: '17:00', task: 'Let\'s finish!' },
];

const chatMessages = [
    {
        isMe: true,
        text: 'Can you give me some feedback on my practice essay about risk management?',
        time: '3:30 PM',
    },
    {
        isMe: false,
        text: 'Of course! I\'d be happy to. Please paste the essay here, and I can give you some pointers on clarity, structure, and how well it aligns with the certification topics.',
        time: '3:31 PM',
    },
    {
        isMe: true,
        text: 'Great, thanks! Here it is...',
        time: '3:32 PM',
    }
]

function LecturesIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v15H6.5A2.5 2.5 0 0 1 4 14.5V4A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>
  );
}

function ExamsIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
      <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m13.2 8.9-1.55 2.3-1.55-2.3a.94.94 0 0 1 1.55-1.4.94.94 0 0 1 1.55 1.4Z"/>
        <path d="M2.99 12A9 9 0 0 0 12 21a9 9 0 0 0 9.01-9"/>
        <path d="M12 3a9 9 0 0 0-9 9"/>
      </svg>
    );
}

function ExercisesIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
    );
}

function TestsIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path>
            <path d="m9 12 2 2 4-4"></path>
        </svg>
    );
}

const icons = { LecturesIcon, ExamsIcon, ExercisesIcon, TestsIcon };

export default function AiCoachPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6 relative">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          AI certification coach
        </h1>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="icon">
            <HelpCircle className="h-5 w-5 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5 text-muted-foreground" />
          </Button>
          <div className="flex items-center gap-2">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://picsum.photos/seed/user/100/100" data-ai-hint="person face" alt="Emerson Philips"/>
              <AvatarFallback>EP</AvatarFallback>
            </Avatar>
            <div className="hidden sm:block">
              <div className="text-sm font-medium">Emerson Philips</div>
              <div className="text-xs text-muted-foreground">Manager</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
            const Icon = icons[stat.icon as keyof typeof icons] || 'div';
            return (
                <Card key={stat.title} className={`${stat.color} border-0`}>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium flex items-center gap-2">
                            <Icon className="h-5 w-5" />
                            {stat.title}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-xs text-muted-foreground">{stat.status}</p>
                        <p className="text-2xl font-bold">
                        {stat.value}
                        <span className="text-sm font-normal text-muted-foreground">/{stat.total}</span>
                        </p>
                    </CardContent>
                </Card>
            )
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>My activity</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
                <ActivityChart />
            </div>
            <div className="space-y-4">
              {activityItems.map((item) => (
                <div key={item.time} className="bg-muted p-3 rounded-lg flex justify-between items-start">
                  <div>
                    <p className="text-xs font-semibold bg-blue-200 text-blue-800 px-2 py-0.5 rounded-full inline-block mb-1">{item.time}</p>
                    <p className="text-sm">{item.task}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <MessageCircle className="h-4 w-4 text-muted-foreground"/>
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <SkillsChart />
          </CardContent>
        </Card>
      </div>

      <Sheet>
        <SheetTrigger asChild>
          <div className="fixed bottom-8 right-8 group">
            <Button size="icon" className="rounded-full w-14 h-14 shadow-lg">
                <MessageCircle className="h-7 w-7" />
            </Button>
          </div>
        </SheetTrigger>
        <SheetContent className="w-full sm:max-w-md p-0 flex flex-col">
            <SheetHeader className="p-6 pb-4">
                <SheetTitle>Chat with AI Coach</SheetTitle>
                <SheetDescription>Get instant help with your certification questions.</SheetDescription>
            </SheetHeader>
            <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-gray-50 dark:bg-gray-900/50">
              {chatMessages.map((msg, index) => (
                  <div key={index} className={`flex items-end gap-2 ${msg.isMe ? 'justify-end' : ''}`}>
                      {!msg.isMe && (
                          <Avatar className="h-8 w-8">
                              <AvatarImage src="https://storage.googleapis.com/stabl-media/misc/raccoon.png" alt="AI Coach" data-ai-hint="mascot illustration" />
                              <AvatarFallback>AI</AvatarFallback>
                          </Avatar>
                      )}
                      <div className={`max-w-xs p-3 rounded-lg ${msg.isMe ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-card border rounded-bl-none'}`}>
                          <p className="text-sm">{msg.text}</p>
                          <p className="text-xs text-right mt-1 opacity-70">{msg.time}</p>
                      </div>
                       {msg.isMe && (
                          <Avatar className="h-8 w-8">
                              <AvatarImage src="https://picsum.photos/seed/user/100/100" alt="Emerson Philips" data-ai-hint="person face" />
                              <AvatarFallback>EP</AvatarFallback>
                          </Avatar>
                      )}
                  </div>
              ))}
            </div>
            <SheetFooter className="p-4 border-t bg-card">
              <div className="relative">
                <Input placeholder="Type a message..." className="pr-24" />
                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Smile className="h-5 w-5 text-muted-foreground" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Paperclip className="h-5 w-5 text-muted-foreground" />
                  </Button>
                  <Button size="sm">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
