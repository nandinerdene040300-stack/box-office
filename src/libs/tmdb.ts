import { cache } from "react";
import { hallIds, SHOWTIMES } from "@/src/constants/halls";
import { GENRES } from "../constants/genres";

export const requestMovieData = cache(async <T>(path: string): Promise<T> => {
  try {
    const apiKey = process.env.TMDB_API_KEY;

    if (!apiKey) {
      throw new Error("TMDB_API_KEY is missing in environment variables");
    }

    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`,
      { next: { revalidate: 3600 } },
    );

    const result = await response.json();

    return result;
  } catch (error) {
    throw new Error("Failed to fetch movie data");
  }
});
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
export const getMovieById = async (id: string) => {
  const movie = await requestMovieData<
    {
      genres: { id: number; name: string }[];
    } & Movie
  >(id);
  const nowPlayingMovies = await getNowPlayingMovies();
  const scheduledMovie = nowPlayingMovies.find(
    (item) => item.id === Number(id),
  );

  return {
    ...movie,
    genres: movie.genres.map((genre) => genre.name),
    hall: scheduledMovie?.hall,
    time: scheduledMovie?.time,
  };
};
