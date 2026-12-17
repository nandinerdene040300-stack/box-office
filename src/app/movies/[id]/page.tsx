import { Header } from "@/src/components/layout/Header";
import { BookingSelectors } from "@/src/components/movie-details/BookingSelectors";
import PageHeroSection from "@/src/components/movie-details/PageHeroSection";
import { HallId } from "@/src/constants/halls";
import { getMovieById, getNowPlayingMovies } from "@/src/libs/tmdb";
import { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

export const instant = false;

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { id } = await params;
  const movieDetail = await getMovieById(id);

  return {
    title: movieDetail.title,
    openGraph: {
      images: movieDetail.poster_path ? [movieDetail.poster_path] : [],
      description: movieDetail.overview
    },
  };
};

export default async function Page({ params }: Props) {
  const { id } = await params;
  const movieDetail = await getMovieById(id);
  const movies = await getNowPlayingMovies();

  const foundMovie = movies.find((movie) => movie.id === Number(id));

  if (!foundMovie) {
    notFound();
  }

  return (
    <>
      <Header />
      <PageHeroSection movie={movieDetail} />
      <BookingSelectors
        time={foundMovie.time}
        hall={foundMovie.hall as HallId}
        movieTitle={foundMovie.title}
        movieId={String(foundMovie.id)}
        poster_path={foundMovie.poster_path}
      />
    </>
  );
}
