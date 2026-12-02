import { getNowPlayingMovies } from "@/libs/tmdb"
async function MoviesContent() {
    const movies = await getNowPlayingMovies()
}
export const MovieCard = () => {
  return (
    <div className="w-56.75 h-111.25 rounded-[14px] border">
       movie={movies[0]}
    </div>
  )
}
