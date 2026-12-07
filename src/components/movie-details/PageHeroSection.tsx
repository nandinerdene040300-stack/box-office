import { getMovieById } from "@/src/libs/tmdb";
import { Button } from "@base-ui/react";
import { Star, Clock, ArrowLeft } from "lucide-react";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function PageHeroSection({ params }: Props) {
  const { id } = await params;
  const movie = await getMovieById(id);

  return (
    <Link href="/" className=" bg-[#09090B] text-white">
      <div className="relative overflow-hidden bg-zinc-950">
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}
          className="object-cover opacity-25" sizes="100vw"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 to-transparent" />

        <button
          type="button"
          className="absolute top-5 text-[#9F9FA9] text-xs flex items-center gap-2 hover:text-white"
        >
          <ArrowLeft className="size-3" /> Back to movies
        </button>

        <div className="absolute inset-0 flex items-center ">
          <div className="flex gap-8 items-center">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-44 rounded-xl shadow-2xl"
            />

            <div className="max-w-2xl">
              <h1 className="text-[60px] font-black">{movie.title}</h1>

              <div className="flex gap-5 mt-4 text-xs text-[#D4D4D8]">
                <span className="flex items-center gap-1">
                  <Star size={16} />
                  {movie.vote_average.toFixed(1)}
                </span>

                <span className="flex items-center gap-1">
                  <Clock size={16} />
                  {movie.runtime} min
                </span>

                <span className="">{movie.genres.join(" • ")}</span>
              </div>

              <p className="text-[#D4D4D8] mt-5 leading-7 text-sm">
                {movie.overview}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
