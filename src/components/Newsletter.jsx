import { useState } from 'react'
import axios from 'axios'

const Newsletter = () => {
  const [email, setEmail] = useState('')
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await axios.post('http://localhost:5000/api/newsletter', { email })
      setSuccess(true)
      setEmail('')
    } catch (err) {
      if (err.response?.status === 409) {
        setError('Cet email est déjà inscrit.')
      } else {
        setError('Une erreur est survenue.')
      }
    }
  }

  return (
    <div className="bg-white text-gray-900 p-6 rounded-lg shadow-lg max-w-md mx-auto">
      <h3 className="text-xl font-semibold mb-2">Inscrivez-vous à notre newsletter</h3>
      <p className="text-gray-600 mb-4">Recevez des offres exclusives et les dernières nouveautés.</p>
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          placeholder="Votre email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
        <button
          type="submit"
          className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
        >
          S'inscrire
        </button>
      </form>
      {success && <p className="text-green-600 mt-2">Merci pour votre inscription !</p>}
      {error && <p className="text-red-600 mt-2">{error}</p>}
    </div>
  )
}

export default Newsletter
