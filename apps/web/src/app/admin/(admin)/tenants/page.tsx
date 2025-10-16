import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TenantsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tenants</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-muted-foreground">CRUD for tenants will appear here.</div>
      </CardContent>
    </Card>
  );
}
