import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-xl font-bold tracking-wide">
        🚌 BusTicket
      </Link>
      <div className="flex gap-4">
        <Link to="/login" className="hover:text-blue-200 transition">Login</Link>
        <Link to="/register" className="bg-white text-blue-700 px-4 py-1 rounded-full font-medium hover:bg-blue-100 transition">
          Register
        </Link>
      </div>
    </nav>
  )
}

export default Navbar