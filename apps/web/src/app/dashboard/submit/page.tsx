"use client";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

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

export default function SubmitInvoicePage() {
  const [path, setPath] = useState("/submitReceipt");
  const [json, setJson] = useState("{\n  \"deviceID\": 0,\n  \"receipt\": {}\n}");
  const [out, setOut] = useState("");
  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit Receipt</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Input value={path} onChange={(e)=>setPath(e.target.value)} placeholder="FDMS path" />
        <Textarea rows={16} value={json} onChange={(e)=>setJson(e.target.value)} />
        <Button onClick={async()=>{
          setOut("...");
          let data: any;
          try { data = JSON.parse(json); } catch { setOut("Invalid JSON"); return; }
          setOut(await callProxy({ path, method:'POST', data }));
        }}>Send</Button>
        <Textarea readOnly rows={10} value={out} />
      </CardContent>
    </Card>
  );
}
