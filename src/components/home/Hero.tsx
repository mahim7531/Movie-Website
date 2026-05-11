import React from 'react';
import { motion } from 'framer-motion';
import { FaPlay, FaPlus, FaInfoCircle, FaStar } from 'react-icons/fa';
import { Movie } from '../../types/movie';
import { getImageUrl } from '../../services/tmdb';
import { useWatchlist } from '../../context/WatchlistContext';
import { Link } from 'react-router-dom';

interface HeroProps {
  movie: Movie | null;
  loading?: boolean;
}

const Hero: React.FC<HeroProps> = ({ movie, loading }) => {
  const { addToWatchlist, isInWatchlist } = useWatchlist();

  if (loading || !movie) {
    return (
      <div className="relative h-[90vh] w-full overflow-hidden bg-card">
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="relative h-full container mx-auto px-4 md:px-8 flex flex-col justify-center">
          <div className="max-w-2xl space-y-6">
            <div className="h-10 w-32 rounded-full bg-white/10" />
            <div className="h-20 w-[70%] rounded-3xl bg-white/10" />
            <div className="space-y-3">
              <div className="h-5 w-full rounded-full bg-white/10" />
              <div className="h-5 w-5/6 rounded-full bg-white/10" />
              <div className="h-5 w-2/3 rounded-full bg-white/10" />
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="h-12 w-40 rounded-full bg-white/10" />
              <div className="h-12 w-40 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
        <div className="absolute bottom-12 right-8 hidden md:block rounded-[32px] bg-white/10 h-56 w-40 animate-pulse" />
      </div>
    );
  }

  const isAdded = isInWatchlist(movie.id);

  return (
    <div className="relative h-[90vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={getImageUrl(movie.backdrop_path, 'original')}
          alt={movie.title || movie.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full container mx-auto px-4 md:px-8 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          {/* Badge */}
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-accent/20 text-accent text-xs font-bold px-3 py-1 rounded-full border border-accent/30 uppercase tracking-widest">
              Featured Content
            </span>
            <div className="flex items-center gap-1 text-yellow-500 font-bold">
              <FaStar size={14} />
              {movie.vote_average.toFixed(1)}
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-4 leading-tight">
            {movie.title || movie.name}
          </h1>

          <p className="text-secondary text-lg md:text-xl mb-8 line-clamp-3 md:line-clamp-none max-w-xl">
            {movie.overview}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link to={`/movie/${movie.id}`} className="btn-primary px-8 py-4 text-lg">
              <FaPlay /> Watch Now
            </Link>
            <button
              onClick={() => isAdded ? null : addToWatchlist(movie)}
              className="btn-secondary px-8 py-4 text-lg"
            >
              <FaPlus /> {isAdded ? 'In Watchlist' : 'Add Watchlist'}
            </button>
            <Link to={`/movie/${movie.id}`} className="p-4 rounded-full glass hover:bg-white/20 transition-all text-white">
              <FaInfoCircle size={24} />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Floating Elements for Cinematic feel */}
      <div className="absolute bottom-12 right-8 hidden md:block">
         <motion.div 
           animate={{ y: [0, -10, 0] }}
           transition={{ duration: 4, repeat: Infinity }}
           className="glass-card p-4 rounded-2xl flex items-center gap-4"
         >
           <div className="w-12 h-16 rounded overflow-hidden">
             <img src={getImageUrl(movie.poster_path)} className="w-full h-full object-cover" alt="" />
           </div>
           <div>
             <div className="text-xs text-secondary mb-1">Trending now</div>
             <div className="text-sm font-bold">New Release</div>
           </div>
         </motion.div>
      </div>
    </div>
  );
};

export default Hero;
