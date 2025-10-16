import { NextResponse } from 'next/server'
import { createFdmsClient } from '@/lib/fdms'

export async function GET() {
  try {
    const client = createFdmsClient()
    
    // Test connection
    const response = await client.request({
      url: '/test',
      method: 'GET'
    })
    
    return NextResponse.json({
      status: 'success',
      message: 'FDMS client is working',
      data: response.data,
      usingMock: process.env.FDMS_MOCK_MODE === 'true' || !process.env.FDMS_CLIENT_CERT
    })
  } catch (error: any) {
    return NextResponse.json({
      status: 'error',
      message: 'FDMS client test failed',
      error: error.message,
      usingMock: process.env.FDMS_MOCK_MODE === 'true' || !process.env.FDMS_CLIENT_CERT,
      suggestion: 'Set FDMS_MOCK_MODE=true for development without certificates'
    }, { status: 500 })
  }
}