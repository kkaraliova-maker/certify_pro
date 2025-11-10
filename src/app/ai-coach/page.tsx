
'use client';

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
import { stats, activityItems, chatMessages, icons } from '@/components/ai-coach/data';
import { LecturesSheetContent } from '@/components/ai-coach/sheets/LecturesSheetContent';
import { ExamsSheetContent } from '@/components/ai-coach/sheets/ExamsSheetContent';
import { ExercisesSheetContent } from '@/components/ai-coach/sheets/ExercisesSheetContent';
import { TestsSheetContent } from '@/components/ai-coach/sheets/TestsSheetContent';


const sheetContentMap: { [key: string]: React.FC } = {
    Lectures: LecturesSheetContent,
    Exams: ExamsSheetContent,
    Exercises: ExercisesSheetContent,
    Tests: TestsSheetContent,
}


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
            const Icon = icons[stat.icon as keyof typeof icons];
            const SheetContentComponent = sheetContentMap[stat.title];
            return (
                <Sheet key={stat.title}>
                    <SheetTrigger asChild>
                        <Card className={`${stat.color} border-0 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all`}>
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium flex items-center gap-2">
                                    {Icon && <Icon className="h-5 w-5" />}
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
                    </SheetTrigger>
                    {SheetContentComponent && (
                         <SheetContent className="w-full sm:max-w-md p-0 flex flex-col">
                            <SheetContentComponent />
                        </SheetContent>
                    )}
                </Sheet>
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
