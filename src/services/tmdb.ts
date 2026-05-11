import axios from 'axios';
import { BASE_URL, TMDB_API_KEY, IMAGE_BASE_URL, POSTER_SIZE, BACKDROP_SIZE } from './config';
import { Movie, MovieDetails } from '../types/movie';

const api = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: TMDB_API_KEY,
  },
});

export const getImageUrl = (path: string, size: string = POSTER_SIZE) => {
  if (!path) return "https://via.placeholder.com/500x750?text=No+Image";
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export const fetchMovies = async (endpoint: string, params = {}): Promise<Movie[]> => {
  try {
    const response = await api.get(endpoint, { params });
    return response.data.results;
  } catch (error) {
    console.error(`Error fetching movies from ${endpoint}:`, error);
    return [];
  }
};

export const fetchMovieDetails = async (id: number): Promise<MovieDetails | null> => {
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
