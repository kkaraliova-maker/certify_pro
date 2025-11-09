import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Send, Paperclip, Smile } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const conversations = [
  {
    name: 'Emily Carter',
    avatar: 'https://picsum.photos/seed/emily/100/100',
    lastMessage: 'Sure, I can help with that. Let\'s schedule a call.',
    time: '2:45 PM',
    unread: 2,
  },
  {
    name: 'Michael Chen',
    avatar: 'https://picsum.photos/seed/michael/100/100',
    lastMessage: 'Great, thank you!',
    time: '1:30 PM',
    unread: 0,
  },
  {
    name: 'AI Coach',
    avatar: 'https://storage.googleapis.com/stabl-media/misc/raccoon.png',
    lastMessage: 'Reminder: Your practice exam is scheduled for tomorrow.',
    time: 'Yesterday',
    unread: 1,
  },
  {
    name: 'Sarah Jenkins',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    lastMessage: 'Can you send over the report?',
    time: 'Yesterday',
    unread: 0,
  },
  {
    name: 'David Rodriguez',
    avatar: 'https://picsum.photos/seed/david/100/100',
    lastMessage: 'See you on Friday!',
    time: '3d ago',
    unread: 0,
  },
];

const messages = [
    {
        sender: 'Emily Carter',
        text: 'Hi Emerson, how are you progressing with the PMP certification materials?',
        time: '2:30 PM',
        isMe: false,
    },
    {
        sender: 'Emerson Philips',
        text: 'I\'m doing well, thanks for asking! I\'ve just completed the section on risk management.',
        time: '2:32 PM',
        isMe: true,
    },
    {
        sender: 'Emily Carter',
        text: 'That\'s great to hear! Risk management is a critical area. Do you have any questions or areas where you\'re feeling stuck?',
        time: '2:33 PM',
        isMe: false,
    },
    {
        sender: 'Emerson Philips',
        text: 'I could use some clarification on quantitative risk analysis. The formulas are a bit tricky.',
        time: '2:35 PM',
        isMe: true,
    },
    {
        sender: 'Emily Carter',
        text: 'Sure, I can help with that. Let\'s schedule a quick 15-minute call to go over it. Are you free this afternoon?',
        time: '2:45 PM',
        isMe: false,
    }
]

export default function MessagesPage() {
  return (
    <div className="flex-1 p-4 md:p-6">
      <Card className="h-full flex flex-col lg:flex-row shadow-none border-0">
        {/* Left Panel: Conversation List */}
        <div className="w-full lg:w-1/3 xl:w-1/4 flex flex-col border-r">
          <div className="p-4">
            <h1 className="text-2xl font-bold tracking-tight font-headline mb-4">
              Messages
            </h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search messages..." className="pl-10" />
            </div>
          </div>
          <Separator />
          <div className="flex-1 overflow-y-auto">
            {conversations.map((convo) => (
              <div
                key={convo.name}
                className={`flex items-center gap-4 p-4 cursor-pointer hover:bg-muted ${convo.name === 'Emily Carter' ? 'bg-muted' : ''}`}
              >
                <Avatar className="h-10 w-10">
                  <AvatarImage src={convo.avatar} alt={convo.name} data-ai-hint="person face" />
                  <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 overflow-hidden">
                  <div className="flex justify-between items-center">
                    <p className="font-semibold truncate">{convo.name}</p>
                    <p className="text-xs text-muted-foreground">{convo.time}</p>
                  </div>
                  <div className="flex justify-between items-start">
                    <p className="text-sm text-muted-foreground truncate">
                      {convo.lastMessage}
                    </p>
                    {convo.unread > 0 && (
                      <span className="bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                        {convo.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel: Chat Window */}
        <div className="flex-1 flex flex-col">
          {/* Chat Header */}
          <div className="flex items-center gap-4 p-4 border-b">
            <Avatar className="h-10 w-10">
              <AvatarImage src="https://picsum.photos/seed/emily/100/100" alt="Emily Carter" data-ai-hint="person face" />
              <AvatarFallback>EC</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">Emily Carter</p>
              <p className="text-xs text-muted-foreground">Online</p>
            </div>
          </div>

          {/* Chat Body */}
          <div className="flex-1 p-6 space-y-6 overflow-y-auto bg-gray-50 dark:bg-gray-900/50">
            {messages.map((msg, index) => (
                <div key={index} className={`flex items-end gap-2 ${msg.isMe ? 'justify-end' : ''}`}>
                    {!msg.isMe && (
                        <Avatar className="h-8 w-8">
                            <AvatarImage src="https://picsum.photos/seed/emily/100/100" alt="Emily Carter" data-ai-hint="person face" />
                            <AvatarFallback>EC</AvatarFallback>
                        </Avatar>
                    )}
                    <div className={`max-w-md p-3 rounded-lg ${msg.isMe ? 'bg-primary text-primary-foreground rounded-br-none' : 'bg-card border rounded-bl-none'}`}>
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

          {/* Chat Footer */}
          <div className="p-4 border-t bg-card">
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
                  <Send className="h-4 w-4 mr-2" />
                  Send
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
