import Navbar from '../components/Navbar'
import { useState } from 'react'

function Home() {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [date, setDate] = useState('')

  function handleSearch(e) {
    e.preventDefault()
    alert(`Searching buses from ${from} to ${to} on ${date}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-blue-700 text-white text-center py-16 px-4">
        <h1 className="text-4xl font-bold mb-2">Find Your Bus</h1>
        <p className="text-blue-200 text-lg">Book tickets fast, travel comfortably</p>
      </div>

      {/* Search Box */}
      <div className="max-w-2xl mx-auto -mt-8 bg-white rounded-2xl shadow-lg p-6">
        <form onSubmit={handleSearch} className="flex flex-col gap-4">

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">From</label>
            <input
              type="text"
              placeholder="e.g. Addis Ababa"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">To</label>
            <input
              type="text"
              placeholder="e.g. Hawassa"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-gray-600">Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Search Buses
          </button>

        </form>
      </div>
    </div>
  )
}

export default Home