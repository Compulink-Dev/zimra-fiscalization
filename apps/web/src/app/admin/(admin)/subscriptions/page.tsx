"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Mock data - replace with actual API calls
const mockSubscriptions = [
  {
    id: "1",
    userId: "user_123",
    plan: "premium",
    status: "active",
    startDate: "2024-01-15",
    endDate: "2025-01-15",
    arcjetEnabled: true,
    paymentMethod: "credit_card",
    price: 29.99,
  },
  {
    id: "2",
    userId: "user_456",
    plan: "basic",
    status: "expired",
    startDate: "2023-11-01",
    endDate: "2024-05-01",
    arcjetEnabled: false,
    paymentMethod: "paypal",
    price: 9.99,
  },
  {
    id: "3",
    userId: "user_789",
    plan: "enterprise",
    status: "active",
    startDate: "2024-03-10",
    endDate: "2024-09-10",
    arcjetEnabled: true,
    paymentMethod: "bank_transfer",
    price: 99.99,
  },
];

const subscriptionPlans = [
  {
    value: "basic",
    label: "Basic",
    price: 9.99,
    features: ["10 devices", "Basic support"],
  },
  {
    value: "premium",
    label: "Premium",
    price: 29.99,
    features: ["50 devices", "Priority support", "Advanced analytics"],
  },
  {
    value: "enterprise",
    label: "Enterprise",
    price: 99.99,
    features: [
      "Unlimited devices",
      "24/7 support",
      "Custom integrations",
      "Dedicated account manager",
    ],
  },
];

export default function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState(mockSubscriptions);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newSubscription, setNewSubscription] = useState({
    userId: "",
    plan: "",
    status: "active",
    arcjetEnabled: true,
    paymentMethod: "",
  });

  // const getStatusBadge = (status: string) => {
  //   const statusConfig = {
  //     active: { variant: "default" as const, label: "Active" },
  //     expired: { variant: "secondary" as const, label: "Expired" },
  //     canceled: { variant: "outline" as const, label: "Canceled" },
  //     pending: { variant: "destructive" as const, label: "Pending" },
  //   };

  //   const config =
  //     statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
  //   return <Badge variant={config.variant}>{config.label}</Badge>;
  // };

  const getPlanBadge = (plan: string) => {
    const planConfig = {
      basic: "bg-blue-100 text-blue-800",
      premium: "bg-purple-100 text-purple-800",
      enterprise: "bg-green-100 text-green-800",
    };

    const className =
      planConfig[plan as keyof typeof planConfig] ||
      "bg-gray-100 text-gray-800";
    return (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium ${className}`}
      >
        {plan}
      </span>
    );
  };

  const handleAddSubscription = () => {
    const subscription = {
      id: (subscriptions.length + 1).toString(),
      userId: newSubscription.userId,
      plan: newSubscription.plan,
      status: newSubscription.status,
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0], // 1 year from now
      arcjetEnabled: newSubscription.arcjetEnabled,
      paymentMethod: newSubscription.paymentMethod,
      price:
        subscriptionPlans.find((p) => p.value === newSubscription.plan)
          ?.price || 0,
    };

    setSubscriptions([...subscriptions, subscription]);
    setNewSubscription({
      userId: "",
      plan: "",
      status: "active",
      arcjetEnabled: true,
      paymentMethod: "",
    });
    setIsDialogOpen(false);
  };

  const toggleArcjet = (subscriptionId: string) => {
    setSubscriptions(
      subscriptions.map((sub) =>
        sub.id === subscriptionId
          ? { ...sub, arcjetEnabled: !sub.arcjetEnabled }
          : sub
      )
    );
  };

  const updateSubscriptionStatus = (
    subscriptionId: string,
    newStatus: string
  ) => {
    setSubscriptions(
      subscriptions.map((sub) =>
        sub.id === subscriptionId ? { ...sub, status: newStatus } : sub
      )
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Subscriptions Management</CardTitle>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button>Add Subscription</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Subscription</DialogTitle>
                <DialogDescription>
                  Create a new subscription plan for a user.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="userId">User ID</Label>
                  <input
                    id="userId"
                    value={newSubscription.userId}
                    onChange={(e) =>
                      setNewSubscription({
                        ...newSubscription,
                        userId: e.target.value,
                      })
                    }
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Enter user ID"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="plan">Subscription Plan</Label>
                  <Select
                    value={newSubscription.plan}
                    onValueChange={(value) =>
                      setNewSubscription({ ...newSubscription, plan: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a plan" />
                    </SelectTrigger>
                    <SelectContent>
                      {subscriptionPlans.map((plan) => (
                        <SelectItem key={plan.value} value={plan.value}>
                          {plan.label} - ${plan.price}/month
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="paymentMethod">Payment Method</Label>
                  <Select
                    value={newSubscription.paymentMethod}
                    onValueChange={(value) =>
                      setNewSubscription({
                        ...newSubscription,
                        paymentMethod: value,
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="credit_card">Credit Card</SelectItem>
                      <SelectItem value="paypal">PayPal</SelectItem>
                      <SelectItem value="bank_transfer">
                        Bank Transfer
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="arcjet"
                    checked={newSubscription.arcjetEnabled}
                    onCheckedChange={(checked) =>
                      setNewSubscription({
                        ...newSubscription,
                        arcjetEnabled: checked,
                      })
                    }
                  />
                  <Label htmlFor="arcjet">Enable Arcjet Notifications</Label>
                </div>
              </div>
              <div className="flex justify-end gap-3">
                <Button
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddSubscription}
                  disabled={
                    !newSubscription.userId ||
                    !newSubscription.plan ||
                    !newSubscription.paymentMethod
                  }
                >
                  Create Subscription
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User ID</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Arcjet</TableHead>
                <TableHead>Start Date</TableHead>
                <TableHead>End Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subscriptions.map((subscription) => (
                <TableRow key={subscription.id}>
                  <TableCell className="font-medium">
                    {subscription.userId}
                  </TableCell>
                  <TableCell>{getPlanBadge(subscription.plan)}</TableCell>
                  <TableCell>
                    <Select
                      value={subscription.status}
                      onValueChange={(value) =>
                        updateSubscriptionStatus(subscription.id, value)
                      }
                    >
                      <SelectTrigger className="w-28">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="expired">Expired</SelectItem>
                        <SelectItem value="canceled">Canceled</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>${subscription.price}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Switch
                        checked={subscription.arcjetEnabled}
                        onCheckedChange={() => toggleArcjet(subscription.id)}
                      />
                      <span className="text-sm">
                        {subscription.arcjetEnabled ? "Enabled" : "Disabled"}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>{subscription.startDate}</TableCell>
                  <TableCell>{subscription.endDate}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="destructive" size="sm">
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Subscription Plans Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Available Plans</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {subscriptionPlans.map((plan) => (
              <Card key={plan.value} className="p-4">
                <CardHeader className="p-0 pb-4">
                  <CardTitle className="text-lg">{plan.label}</CardTitle>
                  <div className="text-2xl font-bold">
                    ${plan.price}
                    <span className="text-sm font-normal text-muted-foreground">
                      /month
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <ul className="space-y-2">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="text-sm">
                        • {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Arcjet Notifications Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Arcjet Notifications Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Email Notifications</h4>
                <p className="text-sm text-muted-foreground">
                  Receive email alerts for subscription events
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">SMS Notifications</h4>
                <p className="text-sm text-muted-foreground">
                  Receive SMS alerts for critical events
                </p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium">Renewal Reminders</h4>
                <p className="text-sm text-muted-foreground">
                  Get notified before subscription renewal
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
