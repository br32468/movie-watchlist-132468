import { useState } from 'react'
import { movies as initialMovies } from '../utils/movies'
import { useAuth } from '../context/AuthContext'

function MoviesPage() {
    const { user } = useAuth()
    const [movies, setMovies] = useState(initialMovies)
    const [newMovie, setNewMovie] = useState({
        title: '',
        director: '',
        genre: '',
        watched: false
    })

    const addMovie = (e) => {
        e.preventDefault()

        if (!newMovie.title.trim() || !newMovie.director.trim()) {
            alert('Title and Director are required')
            return
        }

        const movie = {
            ...newMovie,
            id: Date.now()
        }

        setMovies([...movies, movie])
        setNewMovie({ title: '', director: '', genre: '', watched: false })
    }

    const toggleWatched = (id) => {
        setMovies(movies.map(m =>
            m.id === id ? { ...m, watched: !m.watched } : m
        ))
    }

    const deleteMovie = (id) => {
        if (window.confirm('Delete this movie?')) {
            setMovies(movies.filter(m => m.id !== id))
        }
    }

    if (!user) {
        return <div className="p-8 text-center">Please login to see your movies.</div>
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Movies</h1>

            {/* Add Movie Form */}
            <div className="mb-8">
                <h2 className="text-xl mb-3">Add New Movie</h2>
                <form onSubmit={addMovie} className="flex flex-wrap gap-3">
                    <input
                        type="text"
                        placeholder="Title"
                        value={newMovie.title}
                        onChange={(e) => setNewMovie({...newMovie, title: e.target.value})}
                        className="border p-2 rounded"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Director"
                        value={newMovie.director}
                        onChange={(e) => setNewMovie({...newMovie, director: e.target.value})}
                        className="border p-2 rounded"
                        required
                    />
                    <input
                        type="text"
                        placeholder="Genre"
                        value={newMovie.genre}
                        onChange={(e) => setNewMovie({...newMovie, genre: e.target.value})}
                        className="border p-2 rounded"
                    />
                    <label className="flex items-center gap-1">
                        <input
                            type="checkbox"
                            checked={newMovie.watched}
                            onChange={(e) => setNewMovie({...newMovie, watched: e.target.checked})}
                        />
                        Watched
                    </label>
                    <button
                        type="submit"
                        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    >
                        Add
                    </button>
                </form>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {movies.map(movie => (
                    <div key={movie.id} className="border p-4 rounded">
                        <h3 className="font-bold">{movie.title}</h3>
                        <p>Director: {movie.director}</p>
                        <p>Genre: {movie.genre}</p>

                        <div className="mt-4 flex gap-3">
                            <button
                                onClick={() => toggleWatched(movie.id)}
                                className={`px-3 py-1 rounded text-sm ${
                                    movie.watched ? 'bg-green-200' : 'bg-yellow-200'
                                }`}
                            >
                                {movie.watched ? 'Watched' : 'Not Watched'}
                            </button>
                            <button
                                onClick={() => deleteMovie(movie.id)}
                                className="text-red-600 hover:underline"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MoviesPage