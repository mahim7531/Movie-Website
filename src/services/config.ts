export const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY || "";
export const BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

export const POSTER_SIZE = "w500";
export const BACKDROP_SIZE = "original";

export const ENDPOINTS = {
  trending: "/trending/all/day",
  popular: "/movie/popular",
  topRated: "/movie/top_rated",
  upcoming: "/movie/upcoming",
  action: "/discover/movie?with_genres=28",
  sciFi: "/discover/movie?with_genres=878",
  search: "/search/multi",
  details: (id: number) => `/movie/${id}`,
  tvShows: "/tv/popular",
  genres: "/genre/movie/list",
};
