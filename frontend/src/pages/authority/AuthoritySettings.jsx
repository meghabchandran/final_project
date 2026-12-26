import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Lock, User } from 'lucide-react'
import api from '../../api/axiosClient'

const card = 'rounded-2xl border border-pale-sky-200 bg-white p-5 shadow-sm md:p-6'

function AuthoritySettings() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/api/accounts/me/')
      .then(({ data }) => setUser(data.user || data))
      .catch(() => setError("Couldn't load your account. Please sign in again."))
  }, [])

  const details = user && [
    ['Username', user.username],
    ['Name', [user.first_name, user.last_name].filter(Boolean).join(' ')],
    ['Email', user.email],
    ['Phone', user.phone],
    ['Role', user.role === 'traffic_admin' ? 'Traffic Authority' : user.role],
  ]

  return (
    <div className="max-w-3xl space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-pale-sky-950">Settings</h1>
        <p className="mt-1 text-sm text-pale-sky-500">Your account and security.</p>
      </div>

      <section className={card}>
        <h2 className="mb-3 flex items-center gap-2 font-bold">
          <User size={19} /> Account
        </h2>
        {error && <p className="text-sm text-red-600">{error}</p>}
        {!user && !error && <p className="text-sm text-slate-500">Loading...</p>}
        {details && (
          <dl>
            {details.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 border-t border-pale-sky-100 py-3 text-sm">
                <dt className="text-slate-500">{label}</dt>
                <dd className="break-all text-right font-semibold">{value || 'Not added'}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <section className={`${card} flex flex-wrap items-center justify-between gap-3`}>
        <div>
          <h2 className="flex items-center gap-2 font-bold">
            <Lock size={19} /> Password
          </h2>
          <p className="mt-1 text-sm text-slate-500">Change the password you sign in with.</p>
        </div>
        <button type="button" onClick={() => navigate('/change-password')} className="primary-button text-sm">
          Change password
        </button>
      </section>
    </div>
  )
}

export default AuthoritySettings