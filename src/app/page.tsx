import { getNowPlayingMovies } from "@/src/libs/tmdb";
import { HeroSection } from "../components/home/HeroSection";
import { Header } from "../components/layout/Header";
import NowShowing from "../components/home/NowShowing";
import HallFilter from "../components/home/HallFilter";
import { MovieSearch } from "../components/home/MovieSearch";
import { MovieFeed } from "../components/movies/MovieFeed";

export default async function page() {
  const movies = await getNowPlayingMovies();
  console.log(movies);

  return (
    <div>
      <Header />
      <HeroSection movie={movies[0]}/>
      <div className="flex justify-between">
        <NowShowing movieCount={20} />
        <MovieSearch />
      </div>
      <HallFilter />
      <MovieFeed />
    </div>
  );
}
