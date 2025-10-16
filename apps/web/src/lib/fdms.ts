import https from 'https'
import axios from 'axios'
import fs from 'fs'

function loadPEM(name?: string) {
  if (!name) return undefined
  if (name.includes('-----BEGIN')) return name
  if (fs.existsSync(name)) return fs.readFileSync(name)
  return undefined
}

export function fdmsClient() {
  const baseURL = process.env.FDMS_BASE_URL || 'https://fdmsapitest.zimra.co.zw'
  const cert = loadPEM(process.env.FDMS_CLIENT_CERT)
  const key = loadPEM(process.env.FDMS_CLIENT_KEY)
  const ca = loadPEM(process.env.FDMS_CA_CERT)
  const agent = new https.Agent({ cert, key, ca, rejectUnauthorized: true })
  return axios.create({ baseURL, httpsAgent: agent, timeout: 30000 })
}
