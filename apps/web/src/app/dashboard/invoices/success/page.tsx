import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SuccessInvoicesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Successful Invoices</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-muted-foreground">No data yet.</div>
      </CardContent>
    </Card>
  );
}
