"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function TenantsPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Tenants</CardTitle>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>Add Tenant</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Tenant</DialogTitle>
              <DialogDescription>
                Fill in the tenant information and device registration details.
              </DialogDescription>
            </DialogHeader>

            <div className="grid gap-6 py-4">
              {/* Basic Tenant Information */}
              <div className="grid gap-4">
                <h3 className="text-lg font-semibold">Basic Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="taxPayerName">Taxpayer Name</Label>
                    <Input
                      id="taxPayerName"
                      placeholder="Enter taxpayer name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="taxPayerTIN">TIN Code</Label>
                    <Input
                      id="taxPayerTIN"
                      placeholder="Enter TIN code"
                      maxLength={10}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="vatNumber">VAT Number</Label>
                    <Input
                      id="vatNumber"
                      placeholder="Enter VAT number"
                      maxLength={9}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deviceBranchName">Branch Name</Label>
                    <Input
                      id="deviceBranchName"
                      placeholder="Enter branch name"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deviceBranchAddress">Branch Address</Label>
                  <Textarea
                    id="deviceBranchAddress"
                    placeholder="Enter branch address"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deviceBranchContacts">Branch Contacts</Label>
                  <Input
                    id="deviceBranchContacts"
                    placeholder="Enter contact information"
                  />
                </div>
              </div>

              {/* Device Registration Information */}
              <div className="grid gap-4">
                <h3 className="text-lg font-semibold">Device Registration</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="deviceID">Device ID</Label>
                    <Input
                      id="deviceID"
                      type="number"
                      placeholder="Enter device ID"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="activationKey">Activation Key</Label>
                    <Input
                      id="activationKey"
                      placeholder="Enter activation key"
                      maxLength={8}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deviceSerialNo">Device Serial Number</Label>
                  <Input
                    id="deviceSerialNo"
                    placeholder="Enter device serial number"
                    maxLength={20}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="certificateRequest">
                    Certificate Request (CSR)
                  </Label>
                  <Textarea
                    id="certificateRequest"
                    placeholder="Paste certificate signing request in PEM format"
                    rows={6}
                    className="font-mono text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="deviceCertificate">Device Certificate</Label>
                  <Textarea
                    id="deviceCertificate"
                    placeholder="Device certificate will be generated after registration"
                    rows={4}
                    className="font-mono text-sm"
                    readOnly
                  />
                </div>
              </div>

              {/* Operation Information */}
              <div className="grid gap-4">
                <h3 className="text-lg font-semibold">Operation Details</h3>
                <div className="space-y-2">
                  <Label htmlFor="operationID">Operation ID</Label>
                  <Input
                    id="operationID"
                    placeholder="Operation ID will be assigned by FDMS"
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button
                onClick={() => {
                  // Handle form submission here
                  console.log("Submitting tenant and device data");
                  setIsDialogOpen(false);
                }}
              >
                Save Tenant
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="text-muted-foreground">
          CRUD for tenants will appear here.
        </div>
      </CardContent>
    </Card>
  );
}
