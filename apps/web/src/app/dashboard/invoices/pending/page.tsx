import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PendingInvoicesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending Invoices</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-muted-foreground">No data yet.</div>
      </CardContent>
    </Card>
  );
}
