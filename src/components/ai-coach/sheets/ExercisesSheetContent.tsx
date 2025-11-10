
import { SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Check, Calendar } from 'lucide-react';
import { exercisesData } from '../data';
import { format } from 'date-fns';

export function ExercisesSheetContent() {
    return (
        <>
            <SheetHeader className="p-6 pb-4">
                <SheetTitle>Exercises</SheetTitle>
                <SheetDescription>
                    Track your completed exercises and upcoming deadlines.
                </SheetDescription>
            </SheetHeader>
            <ScrollArea className="flex-1 px-6">
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-3">Passed</h3>
                        <ul className="space-y-3">
                            {exercisesData.passed.map((item, index) => (
                                <li key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                    <div className="flex items-center gap-3">
                                        <Check className="h-5 w-5 text-green-500" />
                                        <span className="text-sm font-medium">{item.title}</span>
                                    </div>
                                    <Badge variant="secondary">Score: {item.score}</Badge>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    <Separator />

                    <div>
                        <h3 className="text-lg font-semibold mb-3">Awaiting</h3>
                        <ul className="space-y-3">
                            {exercisesData.awaiting.map((item, index) => (
                                <li key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                                     <span className="text-sm font-medium">{item.title}</span>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Calendar className="h-4 w-4" />
                                        <span>{format(new Date(item.deadline), 'MMM dd, yyyy')}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </ScrollArea>
        </>
    )
}
