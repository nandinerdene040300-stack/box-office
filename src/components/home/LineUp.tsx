"use client";

import { useState } from "react";
import { MovieSearch } from "./MovieSearch";
import { HallFilter } from "./HallFilter";
import { MovieCard } from "../movies/MovieCard";
import { HallId } from "@/src/constants/halls";
import NowShowing from "./NowShowing";

type LineupProps = {
  movies: Movie[];
};

export const Lineup = ({ movies }: LineupProps) => {
  const [hall, setHall] = useState<HallId | "All halls">("All halls");
  console.log(hall);
  const visible =
    hall === "All halls"
      ? movies
      : movies.filter((movie) => movie.hall === hall);

  return (
    <section id="lineup" className="mx-auto max-w-7xl scroll-mt-24 py-12">
     <div className="flex mb-8 flex-wrap justify-between">
       <div>
        <NowShowing movieCount={20} />
        <HallFilter value={hall} onChange={setHall} />
      </div>
        <MovieSearch />
     </div>
      <div className="grid grid-cols-2 gap-6 py-8 sm:grid-cols-3 lg:grid-cols-5">
        {visible.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};
