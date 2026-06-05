'use client'

import { useState } from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'

export function LeadMagnet() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      setError('Ange en giltig e-postadress')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/rabattkod', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (!res.ok) throw new Error()
      setSuccess(true)
      setEmail('')
    } catch {
      setError('Något gick fel. Försök igen.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-dark-section py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto text-center text-white">
        <span className="inline-block mb-5 px-4 py-1.5 rounded-full bg-white/15 border border-white/30 text-xs font-bold tracking-widest uppercase">
          Abonnemangserbjudande
        </span>
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-4 text-white">
          Starta ett abonnemang – få 10% på första besöket
        </h2>
        <p className="text-white/85 text-base sm:text-lg mb-8 leading-relaxed">
          Låt mig ta hand om måstena regelbundet. Starta ett abonnemang på fönsterputs eller
          trädgårdsservice idag, så drar jag av 10% på ditt allra första besök. Ingen bindningstid,
          bara ett bekymmersfritt hem.
        </p>

        {success ? (
          <div className="bg-white/10 border border-white/30 rounded-2xl p-6 flex flex-col items-center gap-3">
            <CheckCircle size={36} className="text-white" />
            <p className="text-lg font-semibold">Vi har skickat ett mail med din rabattkod nu</p>
            <p className="text-white/80 text-sm">Kolla din inkorg (och skräpposten för säkerhets skull).</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setError('')
                }}
                placeholder="din@epost.se"
                autoComplete="email"
                className="flex-1 px-4 py-3 rounded-xl text-gray-900 placeholder-gray-400 bg-white focus:outline-none focus:ring-2 focus:ring-white/60 text-sm"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 rounded-xl bg-white text-dark-section font-bold hover:bg-white/90 transition-colors disabled:opacity-70 whitespace-nowrap"
              >
                {loading ? 'Skickar...' : 'Få din rabattkod nu'}
              </button>
            </div>
            {error && (
              <p className="text-red-200 text-sm mt-3 flex items-center justify-center gap-1">
                <AlertCircle size={14} />
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}
