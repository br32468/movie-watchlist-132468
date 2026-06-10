import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
              logout()
        navigate('/')
    }

    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">
            <Link to="/" className="font-bold text-lg">Movie Watchlist</Link>
            <div className="flex gap-4 text-sm items-center">
                {user ? (
                    <>
                               <span>Welcome, {user.username}!</span>
                            <button
                            onClick={handleLogout}
                            className="bg-red-600 hover:bg-red-700 px-4 py-1 rounded text-sm"
                        >
                            Logout
                             </button>
                    </>
                ) : (
                    <Link to="/login" className="hover:underline">Login</Link>
                )}
            </div>
        </nav>
    )
}

export default Navbar