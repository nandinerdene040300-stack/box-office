import { GENRES } from "@/src/constants/genres";
import { getNowPlayingMovies } from "@/src/libs/tmdb";
import { Star, Clock } from "lucide-react";
import Link from "next/link";

async function MoviesContent() {
  const movies = await getNowPlayingMovies();
}
type MovieCardProps = {
  movie: Movie;
};

export const MovieCard = ({ movie }: MovieCardProps) => {
  return (
    <Link href={`/movies/${movie.id}`} className="shadow-md hover:shadow-xl  overflow-hidden transition-all duration-700 ease-in-out hover:border border-white rounded-xl">
      <div className="min-w-0 h-full rounded-xl group border border-[#525252] ">
        <div className="relative">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full rounded-t-xl overflow-hidden transition-transform duration-400 group-hover:scale-105  "
          />
          <p className="flex items-center gap-1 text-xs absolute bottom-1 px-3">
            <Star size={12} />
            {movie.vote_average.toFixed(1)}
          </p>
          <div className="pt-[3.5px] pl-2.25 pr-2 pb-[1.5px] text-[10px] font-semibold border border-[#FFFFFF33] absolute top-1 rounded-2xl ml-3 mt-3 bg-[#00000099] text-white">
            HALL {movie.hall}
          </div>
        </div>
        <div className="px-3 pt-5">
          <h2 className="text-base font-semibold ">{movie.title}</h2>

          <p className="text-[#A1A1A1] text-xs pt-0.5">
            {movie.genre_ids.map((id: number) => GENRES[id]).join(" · ")}
          </p>
        </div>
        <p className="flex items-center gap-0.5 text-[11px] text-[#A1A1A1] pb-[17.52px] mx-3 mt-3 border-dashed border-t pt-3">
          <Clock size={12} /> Daily ·{movie.time}
        </p>
      </div>
    </Link>
  );
};
