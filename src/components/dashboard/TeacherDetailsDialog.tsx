'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Course } from './CoursesTable';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface TeacherDetailsDialogProps {
  course: Course | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TeacherDetailsDialog({
  course,
  open,
  onOpenChange,
}: TeacherDetailsDialogProps) {
  if (!course) return null;

  const getAvatarUrl = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id)?.imageUrl || '';
  };
  const getAvatarHint = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id)?.imageHint || '';
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <div className="flex items-center gap-4 mb-4">
            <Avatar className="h-20 w-20">
              <AvatarImage
                src={getAvatarUrl(course.teacherAvatarId)}
                data-ai-hint={getAvatarHint(course.teacherAvatarId)}
                alt={course.teacher}
              />
              <AvatarFallback>{course.teacher.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="text-2xl">{course.teacher}</DialogTitle>
              <DialogDescription>
                Teacher for {course.name}
              </DialogDescription>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-2">About {course.teacher.split(' ')[0]}</h3>
            <p className="text-sm text-muted-foreground">
              {course.teacherBio}
            </p>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
