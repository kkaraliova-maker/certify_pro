'use client';

import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

const courses = [
  {
    name: 'Advanced Project Management',
    teacher: 'Emily Carter',
    teacherAvatarId: 'teacher-1',
    progress: 75,
    nextLesson: 'Risk Mitigation Strategies',
  },
  {
    name: 'Data Science with Python',
    teacher: 'Michael Chen',
    teacherAvatarId: 'teacher-2',
    progress: 45,
    nextLesson: 'Introduction to Pandas',
  },
  {
    name: 'UI/UX Design Fundamentals',
    teacher: 'Sarah Jenkins',
    teacherAvatarId: 'teacher-3',
    progress: 90,
    nextLesson: 'Final Project Submission',
  },
  {
    name: 'Cloud Computing Essentials',
    teacher: 'David Rodriguez',
    teacherAvatarId: 'teacher-4',
    progress: 60,
    nextLesson: 'Virtualization Concepts',
  },
];

export function CoursesTable() {
  const getAvatarUrl = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id)?.imageUrl || '';
  };
  const getAvatarHint = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id)?.imageHint || '';
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Course Name</TableHead>
          <TableHead>Teacher</TableHead>
          <TableHead className="w-[150px]">Progress</TableHead>
          <TableHead>Next Lesson</TableHead>
          <TableHead className="text-right">Next Steps</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {courses.map((course) => (
          <TableRow key={course.name}>
            <TableCell className="font-medium">{course.name}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage
                    src={getAvatarUrl(course.teacherAvatarId)}
                    data-ai-hint={getAvatarHint(course.teacherAvatarId)}
                    alt={course.teacher}
                  />
                  <AvatarFallback>
                    {course.teacher.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                {course.teacher}
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Progress value={course.progress} className="h-2" />
                <span className="text-xs text-muted-foreground">
                  {course.progress}%
                </span>
              </div>
            </TableCell>
            <TableCell>{course.nextLesson}</TableCell>
            <TableCell className="text-right">
              <Button variant="ghost" size="icon">
                <ArrowRight className="h-4 w-4" />
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
