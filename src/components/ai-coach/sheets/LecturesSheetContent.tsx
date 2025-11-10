
import { SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Circle, Clock } from 'lucide-react';
import { lecturesData } from '../data';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const statusMap = {
    completed: { icon: CheckCircle2, color: 'text-green-500', label: 'Completed' },
    in_progress: { icon: Clock, color: 'text-blue-500', label: 'In Progress' },
    not_started: { icon: Circle, color: 'text-muted-foreground', label: 'Not Started' },
};

const MAX_VISIBLE = 7;

export function LecturesSheetContent() {
    const [openAccordions, setOpenAccordions] = useState<string[]>([]);

    const toggleAccordion = (value: string) => {
        setOpenAccordions(prev => 
            prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
        );
    };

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
                    {lecturesData.map((semester, index) => {
                        const visibleLectures = semester.lectures.slice(0, MAX_VISIBLE);
                        const hiddenLectures = semester.lectures.slice(MAX_VISIBLE);
                        const accordionValue = `sub-item-${index}`;

                        return (
                        <AccordionItem value={`item-${index}`} key={index}>
                            <AccordionTrigger className="text-base font-medium">{semester.semester}</AccordionTrigger>
                            <AccordionContent>
                                <div className={cn("relative", semester.lectures.length > 12 && "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-12 after:bg-gradient-to-t after:from-background after:to-transparent after:pointer-events-none")}>
                                    <ul className="space-y-3 pt-2">
                                        {visibleLectures.map((lecture, lectureIndex) => {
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
                                </div>
                                {hiddenLectures.length > 0 && (
                                    <Accordion type="single" collapsible className="w-full mt-2" onValueChange={() => toggleAccordion(accordionValue)} value={openAccordions.includes(accordionValue) ? accordionValue : undefined}>
                                        <AccordionItem value={accordionValue} className="border-none">
                                            <AccordionTrigger className="text-sm justify-center py-2 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                                                {openAccordions.includes(accordionValue) ? 'Show less' : 'Show more'}
                                            </AccordionTrigger>
                                            <AccordionContent>
                                                <ul className="space-y-3 pt-2">
                                                    {hiddenLectures.map((lecture, lectureIndex) => {
                                                        const status = statusMap[lecture.status as keyof typeof statusMap];
                                                        return (
                                                            <li key={`hidden-${lectureIndex}`} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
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
                                    </Accordion>
                                )}
                            </AccordionContent>
                        </AccordionItem>
                    )})}
                </Accordion>
            </ScrollArea>
        </>
    )
}
