import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
    const [username, setUsername] = useState('')
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleLogin = () => {
        if (username.trim() === '') {
            alert('Please enter a username')
            return
        }
        login(username)
        navigate('/movies')
    }
    return (
        <div className="p-8 max-w-sm mx-auto">
               <h1 className="text-2xl font-bold text-gray-900 mb-6">Login</h1>

            <input
                type="text"
                placeholder="Enter your username"
                       value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border border-gray-300 rounded px-4 py-2 mb-4 focus:outline-none focus:border-blue-500"
            />

            <button
                onClick={handleLogin}
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 w-full"
            >
                Login
            </button>
        </div>
    )
}

export default LoginPage