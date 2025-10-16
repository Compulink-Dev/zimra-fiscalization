import { NextResponse } from 'next/server'
import { fdmsClient } from '@/src/lib/fdms'

export async function POST(req: Request) {
  const { path, method = 'POST', params, data, headers } = await req.json().catch(() => ({}))
  if (!path) return NextResponse.json({ error: 'Missing path' }, { status: 400 })
  try {
    const client = fdmsClient()
    const resp = await client.request({ url: path, method, params, data, headers })
    return NextResponse.json(resp.data, { status: resp.status })
  } catch (e: any) {
    if (e.response) return NextResponse.json(e.response.data, { status: e.response.status })
    return NextResponse.json({ error: e.message || 'FDMS error' }, { status: 500 })
  }
}
