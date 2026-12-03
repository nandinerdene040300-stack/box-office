import { Armchair, ArrowRight, CalendarDays, Star } from "lucide-react";
import { GENRES } from "@/src/constants/genres";

export const HeroSection = ({ movie }: { movie: any }) => {
  return (
    <div className="relative mx-auto mt-3 max-w-7xl overflow-hidden sm:m-t-6 sm:w-11/12 sm:rounded-3xl">
      <img
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt="{movie.title}"
      />
      <div className="absolute pl-16 pb-16 bottom-0">
        <p className="font-semibold text-xs absolute">FEATURED SCREENING</p>
        <h1 className="font-black text-5xl max-w-2xl sm:text-7xl tracking-tight pt-6">{movie.title}</h1>
        <div className="flex items-center text-sm gap-3 text-[#D4D4D8] pt-5">
          <Star size={12}/><span>{movie.vote_average}</span><span>|</span><span>{movie.genre_ids.map((id: number) => GENRES[id]).join(" · ")}</span>
        </div>
        <p className="text-[#D4D4D8] text-xs pt-8">{movie.overview}</p>
        <div className="flex gap-3 pt-5">
          <button
            type="button"
            className="bg-[#82181A] rounded-[10px] py-3.75 px-7.25 flex gap-1.5 items-center hover:bg-[#460809]"
          >
            <Armchair size={16} />
            <span>Get tickets</span>
            <ArrowRight size={16} />
          </button>
          <button
            type="button"
            className="text-sm flex items-center gap-1.5 border py-3.75 px-2.5 rounded-[10px] hover:bg-[#242220]"
          >
            <CalendarDays size={12} />
            <span>Browse lineup</span>
          </button>
        </div>
      </div>
    </div>
  );
};
