"use client";

import { Star, Clock, ArrowLeft } from "lucide-react";
import { TrailerDetail } from "./TrailerDetail";
import Link from "next/link";

export default function PageHeroSection({ movie }: { movie: Movie }) {
  const actors = movie?.credits?.cast
    ?.slice(0, 5)
    .map((actor: any) => actor.name)
    .join(" • ");

  const trailer = movie?.videos?.results?.find(
    (v) => v.type === "Trailer" && v.site === "YouTube",
  );

  return (
    <section className="relative overflow-hidden bg-zinc-950 text-white">
      <img
        src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
        alt={movie.title}
        className="absolute inset-0 size-full object-cover object-center opacity-25"
      />
      <div className="absolute inset-0 bg-linear-to-t from-zinc-950 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 py-10 sm:px-8">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-xs text-zinc-300 hover:text-white"
        >
          <ArrowLeft className="size-3" /> Back to movies
        </Link>

        <div className="flex items-end gap-6 sm:gap-10">
          <div className="relative hidden aspect-2/3 w-44 shrink-0 overflow-hidden rounded-xl shadow-2xl sm:block">
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="absolute inset-0 size-full object-cover"
            />
          </div>
        <div className="max-w-2xl py-3">
          <span className="inline-flex h-5 w-fit items-center justify-center">{movie.hall}</span>
          <h1 className="mt-4 text-4xl font-black tracking-tight md:text-6xl text-balance">{movie.title}</h1>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-zinc-300">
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

          <p className="mt-5 text-sm leading-7 text-zinc-300">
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
    </section>
  );
}
