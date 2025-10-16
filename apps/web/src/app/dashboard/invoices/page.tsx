import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AllInvoicesPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>All Invoices</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-muted-foreground">List of all invoices will appear here.</div>
      </CardContent>
    </Card>
  );
}
