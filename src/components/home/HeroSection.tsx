import { Armchair, ArrowRight, CalendarDays, Minus, Star } from "lucide-react";
import { GENRES } from "@/src/constants/genres";
import Link from "next/link";

export const HeroSection = ({ movie }: { movie: any }) => {
  return (
    <section className="relative isolate mx-auto mt-3 max-w-7xl overflow-hidden bg-neutral-900 text-white sm:mt-6 sm:w-11/12 sm:rounded-3xl">
      <img className="absolute inset-0 size-full object-cover object-center"
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt="{movie.title}"
      />
      <div className="absolute inset-0 bg-linear-to-r from-neutral-950 via-neutral-900/70 to-transparent "></div>
      <div className="absolute inset-0 bg-linear-to-t from-neutral-950/95 via-transparent to-transparent"></div>
      <div className="relative flex min-h-104 justify-end max-w-3xl flex-col items-start px-6 py-12 sm:px-12 md:min-h-124 md:py-16 lg:px-16 text-white pl-10 pt-5">
        <p className="mb-6 inline-flex items-center gap-2 text-stone-100 text-xs font-semibold tracking-widest"><Minus className="text-red-800"/>FEATURED SCREENING</p>
        <h1 className="max-w-xl text-5xl font-black leading-none tracking-tighter sm:text-7xl  ">{movie.title}</h1>
        <div className="mt-5 flex items-center gap-3 text-sm text-[#D4D4D8]">
          <Star size={12}/><span>{movie.vote_average.toFixed(1)}</span><span>|</span><span>{movie.genre_ids.map((id: number) => GENRES[id]).join(" · ")}</span>
        </div>
        <p className="text-[#D4D4D8] mt-5 line-clamp-3 max-w-lg text-sm leading-7">{movie.overview}</p>
        <div className="flex gap-3 flex-wrap mt-8">
          <Link href={`/movies/${movie.id}`}
            type="button"
            className="bg-[#82181A] rounded-[10px] py-3.75 px-7.25 flex gap-1.5 items-center hover:bg-[#460809]"
          >
            <Armchair size={16} />
            <span>Get tickets</span>
            <ArrowRight size={16} />
          </Link>
     
          <a href="#lineup"
            className="text-sm flex items-center gap-1.5 border py-3.75 px-2.5 rounded-[10px] scroll-smooth hover:bg-[#242220]"
          >
            <CalendarDays size={12} />
            <span>Browse lineup</span>
          </a>
        </div>
      </div>
    </section>
  );
};
