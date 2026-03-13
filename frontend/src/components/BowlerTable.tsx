import { useEffect, useState } from 'react'

export interface Bowler {
  bowlerID: number
  bowlerLastName: string
  bowlerFirstName: string
  bowlerMiddleInit: string | null
  bowlerAddress: string | null
  bowlerCity: string | null
  bowlerState: string | null
  bowlerZip: string | null
  bowlerPhoneNumber: string | null
  teamName: string
}

function formatName(first: string, middle: string | null, last: string): string {
  const parts = [first, middle ? `${middle}.` : null, last].filter(Boolean)
  return parts.join(' ')
}

export function BowlerTable() {
  const [bowlers, setBowlers] = useState<Bowler[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/api/bowlers')
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`)
        return res.json()
      })
      .then((data) => {
        setBowlers(data)
        setError(null)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="loading">Loading bowlers…</p>
  if (error)
    return (
      <p className="error">
        Error loading bowlers. Make sure the API is running on port 5241. {error}
      </p>
    )

  return (
    <div className="bowler-table-wrapper">
      <table className="bowler-table">
        <thead>
          <tr>
            <th>Bowler Name</th>
            <th>Team Name</th>
            <th>Address</th>
            <th>City</th>
            <th>State</th>
            <th>Zip</th>
            <th>Phone Number</th>
          </tr>
        </thead>
        <tbody>
          {bowlers.map((b) => (
            <tr key={b.bowlerID}>
              <td>
                {formatName(b.bowlerFirstName, b.bowlerMiddleInit, b.bowlerLastName)}
              </td>
              <td>{b.teamName}</td>
              <td>{b.bowlerAddress ?? '—'}</td>
              <td>{b.bowlerCity ?? '—'}</td>
              <td>{b.bowlerState ?? '—'}</td>
              <td>{b.bowlerZip ?? '—'}</td>
              <td>{b.bowlerPhoneNumber ?? '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
