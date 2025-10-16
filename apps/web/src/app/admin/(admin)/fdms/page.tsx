"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

async function callProxy(payload: any) {
  const res = await fetch("/api/fdms/proxy", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const text = await res.text();
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

export default function FDMSToolsPage() {
  return (
    <Tabs defaultValue="verify" className="space-y-4">
      <TabsList className="flex flex-wrap gap-2">
        <TabsTrigger value="verify">verifyTaxpayerInformation</TabsTrigger>
        <TabsTrigger value="register">registerDevice</TabsTrigger>
        <TabsTrigger value="config">getConfig</TabsTrigger>
        <TabsTrigger value="status">getStatus</TabsTrigger>
        <TabsTrigger value="open">openDay</TabsTrigger>
        <TabsTrigger value="submitReceipt">submitReceipt</TabsTrigger>
        <TabsTrigger value="ping">ping</TabsTrigger>
      </TabsList>

      <TabsContent value="verify">
        <VerifyTaxpayerForm />
      </TabsContent>
      <TabsContent value="register">
        <RegisterDeviceForm />
      </TabsContent>
      <TabsContent value="config">
        <GetConfigForm />
      </TabsContent>
      <TabsContent value="status">
        <GetStatusForm />
      </TabsContent>
      <TabsContent value="open">
        <OpenDayForm />
      </TabsContent>
      <TabsContent value="submitReceipt">
        <SubmitReceiptForm />
      </TabsContent>
      <TabsContent value="ping">
        <PingForm />
      </TabsContent>
    </Tabs>
  );
}

function VerifyTaxpayerForm() {
  const [deviceID, setDeviceID] = useState(0);
  const [activationKey, setActivationKey] = useState("");
  const [deviceSerialNo, setDeviceSerialNo] = useState("");
  const [path, setPath] = useState("/verifyTaxpayerInformation");
  const [out, setOut] = useState("");
  return (
    <Card>
      <CardHeader><CardTitle>verifyTaxpayerInformation</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-2 gap-3">
          <Input value={deviceID} onChange={(e)=>setDeviceID(Number(e.target.value))} placeholder="deviceID" />
          <Input value={activationKey} onChange={(e)=>setActivationKey(e.target.value)} placeholder="activationKey" />
          <Input value={deviceSerialNo} onChange={(e)=>setDeviceSerialNo(e.target.value)} placeholder="deviceSerialNo" />
          <Input value={path} onChange={(e)=>setPath(e.target.value)} placeholder="FDMS path" />
        </div>
        <Button onClick={async()=>{
          setOut("...");
          setOut(await callProxy({ path, method:'POST', data:{ deviceID, activationKey, deviceSerialNo } }));
        }}>Send</Button>
        <Textarea readOnly rows={10} value={out} />
      </CardContent>
    </Card>
  )
}

function RegisterDeviceForm() {
  const [deviceID, setDeviceID] = useState(0);
  const [activationKey, setActivationKey] = useState("");
  const [csr, setCsr] = useState("");
  const [path, setPath] = useState("/registerDevice");
  const [out, setOut] = useState("");
  return (
    <Card>
      <CardHeader><CardTitle>registerDevice</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-2 gap-3">
          <Input value={deviceID} onChange={(e)=>setDeviceID(Number(e.target.value))} placeholder="deviceID" />
          <Input value={activationKey} onChange={(e)=>setActivationKey(e.target.value)} placeholder="activationKey" />
          <Input value={path} onChange={(e)=>setPath(e.target.value)} placeholder="FDMS path" />
        </div>
        <Textarea value={csr} onChange={(e)=>setCsr(e.target.value)} placeholder="CSR (PEM)" rows={6} />
        <Button onClick={async()=>{
          setOut("...");
          setOut(await callProxy({ path, method:'POST', data:{ deviceID, activationKey, certificateRequest: csr } }));
        }}>Send</Button>
        <Textarea readOnly rows={10} value={out} />
      </CardContent>
    </Card>
  )
}

function GetConfigForm() {
  const [deviceID, setDeviceID] = useState(0);
  const [path, setPath] = useState("/getConfig");
  const [out, setOut] = useState("");
  return (
    <Card>
      <CardHeader><CardTitle>getConfig</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-2 gap-3">
          <Input value={deviceID} onChange={(e)=>setDeviceID(Number(e.target.value))} placeholder="deviceID" />
          <Input value={path} onChange={(e)=>setPath(e.target.value)} placeholder="FDMS path" />
        </div>
        <Button onClick={async()=>{
          setOut("...");
          setOut(await callProxy({ path, method:'POST', data:{ deviceID } }));
        }}>Send</Button>
        <Textarea readOnly rows={10} value={out} />
      </CardContent>
    </Card>
  )
}

function GetStatusForm() {
  const [deviceID, setDeviceID] = useState(0);
  const [path, setPath] = useState("/getStatus");
  const [out, setOut] = useState("");
  return (
    <Card>
      <CardHeader><CardTitle>getStatus</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-2 gap-3">
          <Input value={deviceID} onChange={(e)=>setDeviceID(Number(e.target.value))} placeholder="deviceID" />
          <Input value={path} onChange={(e)=>setPath(e.target.value)} placeholder="FDMS path" />
        </div>
        <Button onClick={async()=>{
          setOut("...");
          setOut(await callProxy({ path, method:'POST', data:{ deviceID } }));
        }}>Send</Button>
        <Textarea readOnly rows={10} value={out} />
      </CardContent>
    </Card>
  )
}

function OpenDayForm() {
  const [deviceID, setDeviceID] = useState(0);
  const [fiscalDayOpened, setFiscalDayOpened] = useState("");
  const [fiscalDayNo, setFiscalDayNo] = useState("");
  const [path, setPath] = useState("/openDay");
  const [out, setOut] = useState("");
  return (
    <Card>
      <CardHeader><CardTitle>openDay</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-2 gap-3">
          <Input value={deviceID} onChange={(e)=>setDeviceID(Number(e.target.value))} placeholder="deviceID" />
          <Input value={fiscalDayOpened} onChange={(e)=>setFiscalDayOpened(e.target.value)} placeholder="fiscalDayOpened (YYYY-MM-DDTHH:mm:ss)" />
          <Input value={fiscalDayNo} onChange={(e)=>setFiscalDayNo(e.target.value)} placeholder="fiscalDayNo (optional)" />
          <Input value={path} onChange={(e)=>setPath(e.target.value)} placeholder="FDMS path" />
        </div>
        <Button onClick={async()=>{
          setOut("...");
          const data: any = { deviceID, fiscalDayOpened };
          if (fiscalDayNo) data.fiscalDayNo = Number(fiscalDayNo);
          setOut(await callProxy({ path, method:'POST', data }));
        }}>Send</Button>
        <Textarea readOnly rows={10} value={out} />
      </CardContent>
    </Card>
  )
}

function SubmitReceiptForm() {
  const [deviceID, setDeviceID] = useState(0);
  const [path, setPath] = useState("/submitReceipt");
  const [json, setJson] = useState(`{
  "deviceID": 0,
  "receipt": {
    "receiptType": "FiscalInvoice",
    "receiptCurrency": "USD",
    "receiptCounter": 1,
    "receiptGlobalNo": 1,
    "invoiceNo": "IV-1",
    "receiptDate": "2025-01-01T10:00:00",
    "receiptLinesTaxInclusive": true,
    "receiptLines": [
      {"receiptLineType":"Sale","receiptLineNo":1,"receiptLineName":"Item","receiptLinePrice":10,"receiptLineQuantity":1,"receiptLineTotal":10,"taxID":1}
    ],
    "receiptTaxes": [
      {"taxID":1,"taxPercent":0,"taxAmount":0,"salesAmountWithTax":10}
    ],
    "receiptPayments": [
      {"moneyTypeCode":"Cash","paymentAmount":10}
    ],
    "receiptTotal": 10,
    "receiptDeviceSignature": {"hash":"","signature":""}
  }
}`);
  const [out, setOut] = useState("");
  return (
    <Card>
      <CardHeader><CardTitle>submitReceipt (raw JSON)</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-2 gap-3">
          <Input value={deviceID} onChange={(e)=>setDeviceID(Number(e.target.value))} placeholder="deviceID (optional override)" />
          <Input value={path} onChange={(e)=>setPath(e.target.value)} placeholder="FDMS path" />
        </div>
        <Textarea rows={14} value={json} onChange={(e)=>setJson(e.target.value)} />
        <Button onClick={async()=>{
          setOut("...");
          let data: any;
          try { data = JSON.parse(json); } catch { setOut("Invalid JSON"); return; }
          if (deviceID) data.deviceID = deviceID;
          setOut(await callProxy({ path, method:'POST', data }));
        }}>Send</Button>
        <Textarea readOnly rows={10} value={out} />
      </CardContent>
    </Card>
  )
}

function PingForm() {
  const [deviceID, setDeviceID] = useState(0);
  const [path, setPath] = useState("/ping");
  const [out, setOut] = useState("");
  return (
    <Card>
      <CardHeader><CardTitle>ping</CardTitle></CardHeader>
      <CardContent className="space-y-3">
        <div className="grid md:grid-cols-2 gap-3">
          <Input value={deviceID} onChange={(e)=>setDeviceID(Number(e.target.value))} placeholder="deviceID" />
          <Input value={path} onChange={(e)=>setPath(e.target.value)} placeholder="FDMS path" />
        </div>
        <Button onClick={async()=>{
          setOut("...");
          setOut(await callProxy({ path, method:'POST', data:{ deviceID } }));
        }}>Send</Button>
        <Textarea readOnly rows={10} value={out} />
      </CardContent>
    </Card>
  )
}
