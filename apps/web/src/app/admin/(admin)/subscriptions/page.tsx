import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SubscriptionsPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Subscriptions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-muted-foreground">Manage plans, status, and Arcjet notifications here.</div>
      </CardContent>
    </Card>
  );
}
