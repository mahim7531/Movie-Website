import React, { useRef } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { Movie } from '../../types/movie';
import MovieCard from '../movie/MovieCard';

interface MovieSliderProps {
  title: string;
  movies: Movie[];
  loading?: boolean;
}

const MovieSlider: React.FC<MovieSliderProps> = ({ title, movies, loading }) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const { scrollLeft, clientWidth } = sliderRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      sliderRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (loading) {
    return (
      <div className="py-8">
        <div className="h-8 w-48 rounded-lg bg-card mb-6 animate-pulse" />
        <div className="flex gap-4 overflow-hidden">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="min-w-[200px] rounded-3xl overflow-hidden bg-card animate-pulse">
              <div className="aspect-[2/3] bg-white/10" />
              <div className="p-3 space-y-3">
                <div className="h-4 w-3/4 rounded-full bg-white/10" />
                <div className="h-3 w-1/2 rounded-full bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="py-8 group relative">
      <div className="flex items-center justify-between mb-6 px-4 md:px-0">
        <h2 className="text-2xl font-bold tracking-tight border-l-4 border-accent pl-4">{title}</h2>
        <div className="flex gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-full glass hover:bg-accent transition-colors"
          >
            <FaChevronLeft />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-full glass hover:bg-accent transition-colors"
          >
            <FaChevronRight />
          </button>
        </div>
      </div>

      <div
        ref={sliderRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide px-4 md:px-0 scroll-smooth"
      >
        {movies.map((movie) => (
          <div key={movie.id} className="min-w-[160px] md:min-w-[220px] lg:min-w-[250px]">
            <MovieCard movie={movie} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MovieSlider;
