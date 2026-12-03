import { cache } from "react";
import { hallIds, SHOWTIMES } from "@/src/constants/halls";
import { GENRES } from "../constants/genres";

export const requestMovieData = async <T>(path: string): Promise<T> => {
  try {
    const apiKey = process.env.TMDB_API_KEY;

    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`,
      { next: { revalidate: 3600 } },
    );

    const result = await response.json();

    return result;
  } catch (error) {
    throw new Error("Failed to fetch movie data");
  }
};
const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = async () => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");

  return movies.results.map((movie, index) => ({
    ...movie,
    genres: movie.genre_ids.map((genreId) => GENRES[genreId]),
    ...getSlot(index),
  }));
};
