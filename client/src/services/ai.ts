import { apiRequest } from './api'

export async function generateForm(incidentDescription: string) {
  return apiRequest('/ai/generate', {
    method: 'POST',
    body: JSON.stringify({ incidentDescription }),
  })
}