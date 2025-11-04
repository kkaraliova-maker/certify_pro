import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function WorkplacePage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <h1 className="text-3xl font-bold tracking-tight font-headline">Workplace</h1>
      <Card>
        <CardHeader>
          <CardTitle>Workplace</CardTitle>
        </CardHeader>
        <CardContent>
          <p>This is a placeholder for the Workplace page content.</p>
        </CardContent>
      </Card>
    </div>
  );
}
