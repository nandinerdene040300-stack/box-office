"use client";

import { Star, Clock, ArrowLeft } from "lucide-react";
import { TrailerDetail } from "./TrailerDetail";
import Link from "next/link";

export default function PageHeroSection({ movie }: { movie: Movie }) {
  const actors = movie?.credits?.cast
    ?.slice(0, 5)
    .map((actor: any) => actor.name)
    .join(" • ");
  console.log(movie);
  const trailer = movie?.videos?.results?.find(
    (v) => v.type === "Trailer" && v.site === "YouTube",
  );

  return (
    <div className=" bg-[#09090B] text-white px-10">
      <div className="relative overflow-hidden bg-zinc-950">
        <img
          src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
          alt={movie.title}

          className="opacity-25"

        />

        <div className="absolute inset-0 bg-linear-to-t from-zinc-950 to-transparent" />

        <Link
          href="/"
          className="absolute top-5 z-10 text-[#9F9FA9] text-xs flex items-center gap-2 hover:text-white"
        >
          <ArrowLeft className="size-3" /> Back to movies
        </Link>

        <div className="absolute inset-0 flex items-center ">
          <div className="flex gap-8 items-center ">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-44 rounded-xl shadow-2xl"
              />
              </div>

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

                <span>{movie.genres.map((genre) => genre.name).join(" · ")}</span>
              </div>

              <p className="text-[#D4D4D8] mt-5 leading-7 text-sm">
                {movie.overview}
              </p>
              {actors && (
                <p className="text-[#9F9FA9] text-xs flex gap-1.5 pt-5 pb-5">
                  <span className="text-xs font-semibold text-white">Starring</span>
                  {actors}
                </p>
              )}
              <TrailerDetail videoKey={trailer?.key} title={movie.title} />
            </div>
          </div>
        </div>
    </div>
  );
}
