
import { SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { lecturesData } from '../data';

const statusMap = {
    completed: { icon: CheckCircle2, color: 'text-green-500', label: 'Completed' },
    in_progress: { icon: Clock, color: 'text-blue-500', label: 'In Progress' },
    not_started: { icon: Circle, color: 'text-muted-foreground', label: 'Not Started' },
};


export function LecturesSheetContent() {
    return (
        <>
            <SheetHeader className="p-6 pb-4">
                <SheetTitle>Lectures</SheetTitle>
                <SheetDescription>
                    Review your progress across all lectures, organized by semester.
                </SheetDescription>
            </SheetHeader>
            <ScrollArea className="flex-1 px-6">
                <Accordion type="multiple" defaultValue={['item-0']} className="w-full">
                    {lecturesData.map((semester, index) => (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="text-base font-medium">{semester.semester}</AccordionTrigger>
                            <AccordionContent>
                                <ul className="space-y-3 pt-2">
                                    {semester.lectures.map((lecture, lectureIndex) => {
                                        const status = statusMap[lecture.status as keyof typeof statusMap];
                                        return (
                                            <li key={lectureIndex} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                                <div className='flex items-center gap-3'>
                                                    <status.icon className={`h-5 w-5 ${status.color}`} />
                                                    <span className="text-sm font-medium">{lecture.title}</span>
                                                </div>
                                                <Badge variant={lecture.status === 'completed' ? 'default' : 'outline'} className={lecture.status === 'completed' ? 'bg-green-100 text-green-800' : ''}>{status.label}</Badge>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </ScrollArea>
        </>
    )
}
