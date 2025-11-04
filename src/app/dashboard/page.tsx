import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Clock,
  GraduationCap,
  ClipboardCheck,
  BarChart,
} from 'lucide-react';
import { CoursesTable } from '@/components/dashboard/CoursesTable';
import { ScheduleCalendar } from '@/components/dashboard/ScheduleCalendar';

const metricItems = [
  {
    title: 'Average Grade',
    value: '85.6%',
    icon: GraduationCap,
    change: '+2.1%',
    changeType: 'increase',
  },
  {
    title: 'Assignment Time',
    value: '4.2h',
    icon: Clock,
    change: '-0.5h',
    changeType: 'decrease',
  },
  {
    title: 'Classes Attended',
    value: '32/40',
    icon: ClipboardCheck,
    change: '+3',
    changeType: 'increase',
  },
];

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Dashboard
        </h1>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {metricItems.map((item) => (
          <Card key={item.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
              <item.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{item.value}</div>
              <p
                className={`text-xs text-muted-foreground ${
                  item.changeType === 'increase'
                    ? 'text-green-600'
                    : 'text-red-600'
                }`}
              >
                {item.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Course Management</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <CoursesTable />
          </CardContent>
        </Card>
        <Card className="col-span-4 lg:col-span-3">
          <CardHeader>
            <CardTitle>Schedule</CardTitle>
          </CardHeader>
          <CardContent>
            <ScheduleCalendar />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
