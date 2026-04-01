import { useEffect, useState } from 'react'
import { api } from '../api/client'

export default function AdminPage() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await api.get('/admin-dashboard/')
        setMessage(data.message)
      } catch {
        setMessage('Access denied.')
      }
    }
    load()
  }, [])

  return (
    <section className="rounded bg-white p-6 shadow">
      <h1 className="mb-2 text-2xl font-bold">Admin Panel</h1>
      <p>{message}</p>
    </section>
  )
}
