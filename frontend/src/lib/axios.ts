import axios from 'axios'
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE?.replace(/\/$/, '') || 'http://localhost:8000',
  withCredentials: true, // để gửi/nhận cookie httpOnly
})