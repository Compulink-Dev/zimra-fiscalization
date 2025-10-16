import fs from 'fs'
import path from 'path'

const dataDir = path.join(process.cwd(), 'apps', 'web', 'data')
const file = path.join(dataDir, 'messages.json')

function ensure() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true })
  if (!fs.existsSync(file)) fs.writeFileSync(file, '[]', 'utf8')
}

export type Message = {
  id: string
  name: string
  email: string
  subject: string
  body: string
  createdAt: string
}

export function readMessages(): Message[] {
  ensure()
  const raw = fs.readFileSync(file, 'utf8')
  return JSON.parse(raw)
}

export function addMessage(msg: Omit<Message, 'id' | 'createdAt'>) {
  ensure()
  const all = readMessages()
  const newMsg: Message = { ...msg, id: crypto.randomUUID(), createdAt: new Date().toISOString() }
  all.unshift(newMsg)
  fs.writeFileSync(file, JSON.stringify(all, null, 2))
  return newMsg
}
