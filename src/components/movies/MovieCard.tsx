import { GENRES } from "@/src/constants/genres";
import { getNowPlayingMovies } from "@/src/libs/tmdb";
import { Star, Clock } from "lucide-react";
async function MoviesContent() {
  const movies = await getNowPlayingMovies();
}
type MovieCardProps = {
  movie: Movie;
};

export const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <div>
      <div className="w-56.75 h-full rounded-[14px] border">
        <div className="relative">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt="{movie.title}"
            className="w-full rounded-t-xl "
          />
          <p className="flex items-center gap-1 text-xs absolute bottom-1 px-3">
            <Star size={12} />
            {movie.vote_average.toFixed(1)}
          </p>
        </div>
        <div className="px-3 pt-5">
          <h2 className="text-base font-semibold ">{movie.title}</h2>

          <p className="text-[#A1A1A1] text-xs pt-0.5">
            {movie.genre_ids.map((id: number) => GENRES[id]).join(" · ")}
          </p>
        </div>
        <p className="flex items-center gap-0.5 text-[11px] text-[#A1A1A1] pb-[17.52px] mx-3 mt-auto border-dashed border-t">
          <Clock size={12} />
          Daily · 10:00
        </p>
      </div>
    </div>
  );
};
