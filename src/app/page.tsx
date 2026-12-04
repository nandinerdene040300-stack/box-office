import { getNowPlayingMovies } from "@/src/libs/tmdb";
import { HeroSection } from "../components/home/HeroSection";
import { Header } from "../components/layout/Header";
import { Lineup } from "../components/home/LineUp";
import { Footer } from "../components/layout/Footer";

export default async function page() {
  const movies = await getNowPlayingMovies();
  console.log(movies);

  return (
    <div>
      <Header />
      <HeroSection movie={movies[0]} />
      <div>
        <Lineup movies={movies}/>
      </div>
      <Footer/>
    </div>
  );
}
