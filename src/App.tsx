import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Hero from './components/home/Hero'
import MovieSlider from './components/home/MovieSlider'
import { fetchMovies } from './services/tmdb'
import { Movie } from './types/movie'

const HomePage: React.FC = () => {
  const [featuredMovie, setFeaturedMovie] = useState<Movie | null>(null)
  const [popularMovies, setPopularMovies] = useState<Movie[]>([])
  const [topRatedMovies, setTopRatedMovies] = useState<Movie[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadMovieData = async () => {
      const [popular, topRated] = await Promise.all([
        fetchMovies('/movie/popular'),
        fetchMovies('/movie/top_rated'),
      ])

      setPopularMovies(popular)
      setTopRatedMovies(topRated)
      setFeaturedMovie(popular[0] ?? null)
      setLoading(false)
    }

    loadMovieData()
  }, [])

  return (
    <main className="min-h-screen bg-background text-white pt-28">
      <Hero movie={featuredMovie} loading={loading} />
      <section className="container mx-auto px-4 md:px-8 pb-16">
        <MovieSlider title="Popular Movies" movies={popularMovies} loading={loading} />
        <MovieSlider title="Top Rated" movies={topRatedMovies} loading={loading} />
      </section>
    </main>
  )
}

const WatchlistPage: React.FC = () => (
  <main className="min-h-screen bg-background text-white pt-28">
    <div className="container mx-auto px-4 md:px-8 py-20">
      <h1 className="text-4xl font-black mb-6">Watchlist</h1>
      <p className="text-secondary">Your saved titles will appear here once you add them.</p>
    </div>
  </main>
)

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/watchlist" element={<WatchlistPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
