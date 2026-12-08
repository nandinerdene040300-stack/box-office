import { Header } from "@/src/components/layout/Header";
import { BookingSelectors } from "@/src/components/movie-details/BookingSelectors";
import PageHeroSection from "@/src/components/movie-details/PageHeroSection";
import { HallId } from "@/src/constants/halls";
import { getMovieById } from "@/src/libs/tmdb";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: Props) {
  const { id } = await params;
  const movie = await getMovieById(id);
  return (
    <>
      <Header />
      <PageHeroSection params={params} />
      <BookingSelectors time={movie.time} hall={movie.hall as HallId} />
    </>
  );
}
