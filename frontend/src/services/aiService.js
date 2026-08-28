import axios from 'axios'

const API_URL = 'http://localhost:8000/api/v1/ai/text-to-lot'

export async function analyzeProduce(text) {
  const resp = await axios.post(API_URL, { text })
  return resp.data
}

export default { analyzeProduce }
