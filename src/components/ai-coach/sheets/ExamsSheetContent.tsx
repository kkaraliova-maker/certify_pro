
import { SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Check, Calendar } from 'lucide-react';
import { examsData } from '../data';
import { format } from 'date-fns';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const MAX_VISIBLE = 7;

export function ExamsSheetContent() {
    const [openAccordion, setOpenAccordion] = useState<string | undefined>();
    const [openAwaitingAccordion, setOpenAwaitingAccordion] = useState<string | undefined>();

    const visiblePassed = examsData.passed.slice(0, MAX_VISIBLE);
    const hiddenPassed = examsData.passed.slice(MAX_VISIBLE);

    const visibleAwaiting = examsData.awaiting.slice(0, MAX_VISIBLE);
    const hiddenAwaiting = examsData.awaiting.slice(MAX_VISIBLE);

    return (
        <>
            <SheetHeader className="p-6 pb-4">
                <SheetTitle>Exams</SheetTitle>
                <SheetDescription>
                    Track your completed exams and see what's coming up next.
                </SheetDescription>
            </SheetHeader>
            <ScrollArea className="flex-1 px-6">
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-3">Passed ({examsData.passed.length})</h3>
                        <div className={cn("relative", examsData.passed.length > 12 && "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-12 after:bg-gradient-to-t after:from-background after:to-transparent after:pointer-events-none")}>
                            <ul className="space-y-3">
                                {visiblePassed.map((exam, index) => (
                                    <li key={`passed-${index}`} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                        <div className="flex items-center gap-3">
                                            <Check className="h-5 w-5 text-green-500" />
                                            <span className="text-sm font-medium">{exam.title}</span>
                                        </div>
                                        <Badge variant="secondary">Score: {exam.score}</Badge>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        {hiddenPassed.length > 0 && (
                             <Accordion type="single" collapsible className="w-full mt-2" onValueChange={setOpenAccordion}>
                                <AccordionItem value="item-1" className="border-none">
                                    <AccordionTrigger className="text-sm justify-center py-2 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                                        {openAccordion === 'item-1' ? 'Show less' : 'Show more'}
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <ul className="space-y-3 pt-2">
                                        {hiddenPassed.map((exam, index) => (
                                            <li key={`hidden-passed-${index}`} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                                <div className="flex items-center gap-3">
                                                    <Check className="h-5 w-5 text-green-500" />
                                                    <span className="text-sm font-medium">{exam.title}</span>
                                                </div>
                                                <Badge variant="secondary">Score: {exam.score}</Badge>
                                            </li>
                                        ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        )}
                    </div>
                    
                    <Separator />

                    <div>
                        <h3 className="text-lg font-semibold mb-3">Awaiting ({examsData.awaiting.length})</h3>
                         <div className={cn("relative", examsData.awaiting.length > 12 && "after:absolute after:bottom-0 after:left-0 after:right-0 after:h-12 after:bg-gradient-to-t after:from-background after:to-transparent after:pointer-events-none")}>
                            <ul className="space-y-3">
                                {visibleAwaiting.map((exam, index) => (
                                    <li key={`awaiting-${index}`} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                        <span className="text-sm font-medium">{exam.title}</span>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <Calendar className="h-4 w-4" />
                                            <span>{format(new Date(exam.deadline), 'MMM dd, yyyy')}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                         {hiddenAwaiting.length > 0 && (
                             <Accordion type="single" collapsible className="w-full mt-2" onValueChange={setOpenAwaitingAccordion}>
                                <AccordionItem value="item-1" className="border-none">
                                <AccordionTrigger className="text-sm justify-center py-2 hover:no-underline [&[data-state=open]>svg]:rotate-180">
                                        {openAwaitingAccordion === 'item-1' ? 'Show less' : 'Show more'}
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <ul className="space-y-3 pt-2">
                                        {hiddenAwaiting.map((exam, index) => (
                                            <li key={`hidden-awaiting-${index}`} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                                <span className="text-sm font-medium">{exam.title}</span>
                                                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                    <Calendar className="h-4 w-4" />
                                                    <span>{format(new Date(exam.deadline), 'MMM dd, yyyy')}</span>
                                                </div>
                                            </li>
                                        ))}
                                        </ul>
                                    </AccordionContent>
                                </AccordionItem>
                            </Accordion>
                        )}
                    </div>
                </div>
            </ScrollArea>
        </>
    )
}
