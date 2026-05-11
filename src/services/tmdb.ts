import axios from 'axios';
import { BASE_URL, TMDB_API_KEY, IMAGE_BASE_URL, POSTER_SIZE, BACKDROP_SIZE } from './config';
import { Movie, MovieDetails } from '../types/movie';
import { dummyMovies } from '../data/dummyMovies';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

const fallbackMovies = (endpoint: string): Movie[] => {
  if (endpoint.includes('/movie/top_rated')) {
    return [...dummyMovies].reverse();
  }
  return dummyMovies;
};

export const getImageUrl = (path: string, size: string = POSTER_SIZE) => {
  if (!path) return 'https://via.placeholder.com/500x750?text=No+Image';
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export const fetchMovies = async (endpoint: string, params = {}): Promise<Movie[]> => {
  if (!TMDB_API_KEY) {
    console.warn('VITE_TMDB_API_KEY is not set. Using dummy movie data.');
    return fallbackMovies(endpoint);
  }

  try {
    const response = await api.get(endpoint, { params });
    return response.data.results;
  } catch (error: unknown) {
    console.error(`Error fetching movies from ${endpoint}:`, error);

    if (axios.isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0)) {
      console.warn('TMDB API key invalid or unauthorized. Falling back to dummy data.');
      return fallbackMovies(endpoint);
    }

    return [];
  }
};

export const fetchMovieDetails = async (id: number): Promise<MovieDetails | null> => {
  if (!TMDB_API_KEY) {
    console.warn('VITE_TMDB_API_KEY is not set. Movie detail fetch will not run.');
    return null;
  }

  try {
    const response = await api.get(`/movie/${id}`, {
      params: { append_to_response: 'videos,credits' },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching details for movie ${id}:`, error);
    return null;
  }
};

export const searchMovies = async (query: string): Promise<Movie[]> => {
  if (!query) return [];
  if (!TMDB_API_KEY) {
    console.warn('VITE_TMDB_API_KEY is not set. Search will return dummy results.');
    return dummyMovies.filter((movie) => movie.title.toLowerCase().includes(query.toLowerCase()));
  }

  try {
    const response = await api.get('/search/multi', {
      params: { query },
    });
    return response.data.results;
  } catch (error) {
    console.error(`Error searching for ${query}:`, error);
    return [];
  }
};
