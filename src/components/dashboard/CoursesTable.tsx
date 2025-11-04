'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';

const courses = [
  {
    name: 'Advanced Project Management',
    teacher: 'Emily Carter',
    progress: 75,
    nextLesson: 'Risk Mitigation Strategies',
    nextLessonDate: new Date(new Date().setDate(new Date().getDate() + 2)),
  },
  {
    name: 'Data Science with Python',
    teacher: 'Michael Chen',
    progress: 45,
    nextLesson: 'Introduction to Pandas',
    nextLessonDate: new Date(new Date().setDate(new Date().getDate() + 4)),
  },
  {
    name: 'UI/UX Design Fundamentals',
    teacher: 'Sarah Jenkins',
    progress: 90,
    nextLesson: 'Final Project Submission',
    nextLessonDate: new Date(new Date().setDate(new Date().getDate() + 7)),
  },
  {
    name: 'Cloud Computing Essentials',
    teacher: 'David Rodriguez',
    progress: 60,
    nextLesson: 'Virtualization Concepts',
    nextLessonDate: new Date(new Date().setDate(new Date().getDate() + 5)),
  },
];

export type Course = (typeof courses)[0];

export function CoursesTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Course Name</TableHead>
          <TableHead>Teacher</TableHead>
          <TableHead className="w-[150px]">Progress</TableHead>
          <TableHead>Next Lesson</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {courses.map((course) => (
          <TableRow key={course.name}>
            <TableCell className="font-medium">{course.name}</TableCell>
            <TableCell>{course.teacher}</TableCell>
            <TableCell>
              <div className="flex items-center gap-2">
                <Progress value={course.progress} className="h-2" />
                <span className="text-xs text-muted-foreground">
                  {course.progress}%
                </span>
              </div>
            </TableCell>
            <TableCell>
              {course.nextLesson} -{' '}
              {course.nextLessonDate.toLocaleDateString()}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
