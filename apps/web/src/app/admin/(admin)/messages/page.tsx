// import { readMessages } from '@/src/lib/messages'

// export default function MessagesPage() {
//   const msgs = readMessages()
//   return (
//     <main>
//       <h1 className="text-2xl font-semibold mb-4">Messages</h1>
//       {msgs.length === 0 ? (
//         <p className="text-gray-500">No messages yet.</p>
//       ) : (
//         <ul className="space-y-3">
//           {msgs.map(m => (
//             <li key={m.id} className="border rounded p-3">
//               <div className="text-sm text-gray-500">{new Date(m.createdAt).toLocaleString()}</div>
//               <div className="font-semibold">{m.subject}</div>
//               <div className="text-sm">From: {m.name} &lt;{m.email}&gt;</div>
//               <p className="mt-2 whitespace-pre-wrap">{m.body}</p>
//             </li>
//           ))}
//         </ul>
//       )}
//     </main>
//   )
// }

import { readMessages } from "@/lib/messages";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MessagesPage() {
  const msgs = readMessages();
  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Messages ({msgs.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {msgs.length === 0 ? (
            <div className="text-muted-foreground">No messages yet.</div>
          ) : (
            <ul className="space-y-3">
              {msgs.map((m) => (
                <li key={m.id} className="border rounded p-3">
                  <div className="text-xs text-muted-foreground">
                    {new Date(m.createdAt).toLocaleString()}
                  </div>
                  <div className="font-medium">{m.subject}</div>
                  <div className="text-sm">
                    From: {m.name} &lt;{m.email}&gt;
                  </div>
                  <p className="mt-2 whitespace-pre-wrap">{m.body}</p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
