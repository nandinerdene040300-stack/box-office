import { getNowPlayingMovies } from "@/src/libs/tmdb"
import { MovieCard } from "./MovieCard";

export const MovieFeed = async() => {
  const movies = await getNowPlayingMovies();
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {movies.map((movie: any) => (
        <MovieCard key={movie.id} movie={movie}/>
      ))}
                                                                                                         
    </div>
  )
}


