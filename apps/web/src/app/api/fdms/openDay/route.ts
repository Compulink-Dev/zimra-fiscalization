import { NextResponse } from 'next/server'
import { z } from 'zod'
import { postFDMS } from '@/lib/fdms-endpoints'

const BodySchema = z.object({
  deviceID: z.number().int(),
  fiscalDayOpened: z.string().min(1),
  fiscalDayNo: z.number().int().optional(),
})

export async function POST(req: Request) {
  const json = await req.json().catch(() => undefined)
  const parsed = BodySchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid body', details: parsed.error.flatten() }, { status: 400 })
  }
  const data = parsed.data
  try {
    const out = await postFDMS<typeof data, unknown>('/openDay', data)
    return NextResponse.json(out)
  } catch (e: unknown) {
    const err = e as { response?: { status: number, data?: unknown }, message?: string }
    if (err.response) return NextResponse.json(err.response.data ?? { error: 'FDMS error' }, { status: err.response.status })
    return NextResponse.json({ error: err.message ?? 'FDMS error' }, { status: 500 })
  }
}