import { fdmsClient } from '@/lib/fdms'

export type FDMSHeaders = {
  DeviceModelName?: string
  DeviceModelVersion?: string
}

function buildHeaders(extra?: Record<string, string>): Record<string, string> {
  const headers: Record<string, string> = {}
  if (process.env.FDMS_DEVICE_MODEL_NAME) headers['DeviceModelName'] = process.env.FDMS_DEVICE_MODEL_NAME
  if (process.env.FDMS_DEVICE_MODEL_VERSION) headers['DeviceModelVersion'] = process.env.FDMS_DEVICE_MODEL_VERSION
  return { ...headers, ...(extra || {}) }
}

export async function postFDMS<TIn extends object, TOut = unknown>(path: string, data: TIn, headers?: Record<string, string>): Promise<TOut> {
  const client = fdmsClient()
  const resp = await client.post<TOut>(path, data, { headers: buildHeaders(headers) })
  return resp.data
}

export async function getFDMS<TOut = unknown>(path: string, params?: Record<string, unknown>, headers?: Record<string, string>): Promise<TOut> {
  const client = fdmsClient()
  const resp = await client.get<TOut>(path, { params, headers: buildHeaders(headers) })
  return resp.data
}