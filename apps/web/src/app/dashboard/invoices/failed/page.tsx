import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FailedInvoicesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Failed Invoices</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-muted-foreground">No data yet.</div>
      </CardContent>
    </Card>
  );
}
