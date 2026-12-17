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
  const [search, setSearch] = useState("");
  const visible = movies.filter((movie) => {
    const matchHall= hall === "All halls"
      || movie.hall === hall;
const matchSearch = movie.title.toLowerCase().includes(search.toLowerCase());
return matchHall && matchSearch;
  })
  return (
    <section id="lineup" className="mx-auto max-w-7xl scroll-mt-24 py-12 px-10">
     <div className="flex flex-wrap justify-between flex-col">
       <div className="mb-8 flex flex-wrap items-center justify-between gap-6">
        <NowShowing movieCount={visible.length} />
        <MovieSearch value={search} onChange={setSearch} />
      </div>
        <HallFilter value={hall} onChange={setHall} />
     </div>
      <div className="grid grid-cols-2 gap-6 py-8 sm:grid-cols-3 lg:grid-cols-5">
        {visible.length > 0 ? (visible.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))
      ) : (
       <div className="w-102 h-60 border border-dashed rounded-[8px] border-[#383838] flex flex-col justify-center items-center">
        <p className="font-semibold text-lg">No movies found</p>
        <p className="text-base text-[#A1A1A1]">Try a different title or hall.</p>
        <button onClick={() => { setSearch(""); setHall("All halls");}} className="text-base font-semibold hover:underline">Clear filters</button>
       </div>
      )}
      </div>
    </section>
  );
};
