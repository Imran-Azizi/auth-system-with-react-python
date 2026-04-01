import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <section className="rounded bg-white p-6 shadow">
      <h1 className="mb-2 text-2xl font-bold">Dashboard</h1>
      <p className="text-slate-700">Welcome, {user?.username}.</p>
      <p className="text-slate-700">Your role: {user?.role}</p>
    </section>
  )
}
