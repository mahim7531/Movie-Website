import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaPlay, FaPlus, FaCheck, FaStar } from 'react-icons/fa';
import { Movie } from '../../types/movie';
import { getImageUrl } from '../../services/tmdb';
import { useWatchlist } from '../../context/WatchlistContext';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface MovieCardProps {
  movie: Movie;
  className?: string;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, className }) => {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = useWatchlist();
  const isAdded = isInWatchlist(movie.id);

  const handleWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isAdded) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10 }}
      className={cn("group relative bg-card rounded-xl overflow-hidden shadow-lg transition-all duration-300", className)}
    >
      <Link to={`/movie/${movie.id}`}>
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={getImageUrl(movie.poster_path)}
            alt={movie.title || movie.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
            <motion.div
              initial={{ scale: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-white shadow-xl shadow-accent/50"
            >
              <FaPlay className="ml-1" />
            </motion.div>
            <button
              onClick={handleWatchlist}
              className="flex items-center gap-2 text-sm font-medium bg-white/20 backdrop-blur-md px-4 py-2 rounded-full hover:bg-white/30 transition-colors"
            >
              {isAdded ? <><FaCheck /> Watchlisted</> : <><FaPlus /> Watchlist</>}
            </button>
          </div>

          {/* Rating Badge */}
          <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1 text-xs font-bold text-yellow-500 border border-white/10">
            <FaStar size={10} />
            {movie.vote_average.toFixed(1)}
          </div>
        </div>

        <div className="p-3">
          <h3 className="font-semibold text-sm truncate group-hover:text-accent transition-colors">
            {movie.title || movie.name}
          </h3>
          <div className="flex items-center justify-between mt-1 text-[10px] text-secondary font-medium">
            <span>{new Date(movie.release_date || movie.first_air_date || '').getFullYear() || 'N/A'}</span>
            <span className="uppercase border border-white/10 px-1 rounded">
              {movie.media_type || 'Movie'}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default MovieCard;
