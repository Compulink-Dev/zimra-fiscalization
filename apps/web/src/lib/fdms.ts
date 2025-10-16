import https from 'https'
import axios, { AxiosInstance} from 'axios'
import fs from 'fs'

export interface FDMSRequest {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  params?: Record<string, any>
  data?: any
  headers?: Record<string, string>
}

function loadPEM(name?: string) {
  if (!name) return undefined
  if (name.includes('-----BEGIN')) return name
  if (fs.existsSync(name)) return fs.readFileSync(name)
  return undefined
}

export function fdmsClient(): AxiosInstance {
  const baseURL = process.env.FDMS_BASE_URL || 'https://fdmsapitest.zimra.co.zw'
  const cert = loadPEM(process.env.FDMS_CLIENT_CERT)
  const key = loadPEM(process.env.FDMS_CLIENT_KEY)
  const ca = loadPEM(process.env.FDMS_CA_CERT)
  
  const agent = new https.Agent({ 
    cert, 
    key, 
    ca, 
    rejectUnauthorized: true 
  })
  
  return axios.create({ 
    baseURL, 
    httpsAgent: agent, 
    timeout: 30000 
  })
}

// Mock client for development when certificates are not available
export function mockFdmsClient(): AxiosInstance {
  const baseURL = process.env.FDMS_MOCK_URL || 'https://jsonplaceholder.typicode.com'
  
  return axios.create({
    baseURL,
    timeout: 5000,
  })
}

// Utility function to check if we should use mock mode
export function shouldUseMock(): boolean {
  return process.env.NODE_ENV === 'development' && 
         (!process.env.FDMS_CLIENT_CERT || 
          !process.env.FDMS_CLIENT_KEY || 
          process.env.FDMS_MOCK_MODE === 'true')
}

// Main client function that automatically chooses between real and mock
export function createFdmsClient(): AxiosInstance {
  if (shouldUseMock()) {
    console.warn('Using mock FDMS client - set FDMS_CLIENT_CERT and FDMS_CLIENT_KEY for real connections')
    return mockFdmsClient()
  }
  
  return fdmsClient()
}

// Convenience methods for common FDMS operations
export const fdmsAPI = {
  async registerDevice(deviceData: any) {
    const client = createFdmsClient()
    return client.post('/DeviceRegistration', deviceData)
  },

  async submitReceipt(receiptData: any) {
    const client = createFdmsClient()
    return client.post('/Receipt', receiptData)
  },

  async getDeviceStatus(deviceId: string) {
    const client = createFdmsClient()
    return client.get(`/DeviceStatus/${deviceId}`)
  },

  async openFiscalDay(deviceData: any) {
    const client = createFdmsClient()
    return client.post('/OpenFiscalDay', deviceData)
  },

  async closeFiscalDay(deviceData: any) {
    const client = createFdmsClient()
    return client.post('/CloseFiscalDay', deviceData)
  },

  async reconcileCounters(reconciliationData: any) {
    const client = createFdmsClient()
    return client.post('/Reconcile', reconciliationData)
  },
}

export default createFdmsClient