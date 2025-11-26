// API proxy for public banner endpoints
import axios from 'axios'

const BACKEND_URL = process.env.BACKEND_URL || 'https://boganto.com';

export default async function handler(req, res) {
  try {
    const backendResponse = await axios({
      method: req.method,
      url: `${BACKEND_URL}/api/banner`,
      headers: {
        'Content-Type': 'application/json'
      },
      validateStatus: () => true
    })
    
    res.status(backendResponse.status).json(backendResponse.data)
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: 'Failed to fetch banners',
      message: error.message 
    })
  }
}
