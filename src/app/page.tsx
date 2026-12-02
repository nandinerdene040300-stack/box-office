import { getNowPlayingMovies } from "@/libs/tmdb";
import { HeroSection } from "../components/home/HeroSection";
import { Header } from "../components/layout/Header";
import  NowShowing  from "../components/home/NowShowing";
import { MovieCard } from "../components/movies/MovieCard";
import HallFilter from "../components/home/HallFilter";


export default async function page() {
  const movies = await getNowPlayingMovies();
console.log(movies);

  return (
    <div>
      <Header />
      <HeroSection />
      <NowShowing movieCount={20} />
      <HallFilter/>
      <MovieCard/>
    </div>
  );
}
