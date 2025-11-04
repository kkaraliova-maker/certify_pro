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
import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import { TeacherDetailsDialog } from './TeacherDetailsDialog';

const courses = [
  {
    name: 'Advanced Project Management',
    teacher: 'Emily Carter',
    teacherAvatarId: 'teacher-1',
    progress: 75,
    nextLesson: 'Risk Mitigation Strategies',
    teacherBio: 'Emily is a PMP certified professional with over 15 years of experience in managing large-scale IT projects. She is passionate about agile methodologies.'
  },
  {
    name: 'Data Science with Python',
    teacher: 'Michael Chen',
    teacherAvatarId: 'teacher-2',
    progress: 45,
    nextLesson: 'Introduction to Pandas',
    teacherBio: 'Michael is a data scientist at a top tech company. He specializes in machine learning and data visualization with Python.'
  },
  {
    name: 'UI/UX Design Fundamentals',
    teacher: 'Sarah Jenkins',
    teacherAvatarId: 'teacher-3',
    progress: 90,
    nextLesson: 'Final Project Submission',
    teacherBio: 'Sarah is an award-winning UI/UX designer who has worked with several startups and Fortune 500 companies. She loves creating intuitive user experiences.'
  },
  {
    name: 'Cloud Computing Essentials',
    teacher: 'David Rodriguez',
    teacherAvatarId: 'teacher-4',
    progress: 60,
    nextLesson: 'Virtualization Concepts',
    teacherBio: 'David is a certified cloud solutions architect with expertise in AWS, Azure, and Google Cloud. He enjoys helping students demystify the cloud.'
  },
];

export type Course = (typeof courses)[0];

export function CoursesTable() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const getAvatarUrl = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id)?.imageUrl || '';
  };
  const getAvatarHint = (id: string) => {
    return PlaceHolderImages.find((img) => img.id === id)?.imageHint || '';
  };

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Course Name</TableHead>
            <TableHead>Teacher</TableHead>
            <TableHead className="w-[150px]">Progress</TableHead>
            <TableHead>Next Lesson</TableHead>
            <TableHead className="text-right"></TableHead>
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
                <Button variant="ghost" size="icon" onClick={() => setSelectedCourse(course)}>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TeacherDetailsDialog
        course={selectedCourse}
        open={!!selectedCourse}
        onOpenChange={(isOpen) => !isOpen && setSelectedCourse(null)}
      />
    </>
  );
}
