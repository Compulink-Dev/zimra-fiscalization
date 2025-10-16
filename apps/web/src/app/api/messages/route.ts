import { NextResponse } from 'next/server'
import { addMessage, readMessages } from '@/src/lib/messages'

export async function GET() {
  return NextResponse.json(readMessages())
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const { name, email, subject, body: text } = body || {}
  if (!name || !email || !subject || !text) return NextResponse.json({ error: 'Invalid' }, { status: 400 })
  const saved = addMessage({ name, email, subject, body: text })
  return NextResponse.json({ ok: true, id: saved.id })
}
