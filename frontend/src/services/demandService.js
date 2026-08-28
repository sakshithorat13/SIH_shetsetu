import axios from 'axios'

const BACKEND_URL = 'http://localhost:5000'


export const createDemand = async (demandData) => {

  console.log(
    'Sending demand to backend:',
    demandData
  )

  const response = await axios.post(
    `${BACKEND_URL}/api/demands`,
    demandData
  )

  console.log(
    'Backend demand response:',
    response.data
  )

  return response.data
}


export const getBuyerDemands = async (buyerId) => {

  const response = await axios.get(
    `${BACKEND_URL}/api/demands/buyer/${buyerId}`
  )

  return response.data
}