import { Header } from "@/src/components/layout/Header";
import { DateSelector } from "@/src/components/movie-details/DateSelector";
import PageHeroSection from "@/src/components/movie-details/PageHeroSection";
import { TimeSelector}  from "@/src/components/movie-details/TimeSelector";


type Props = {
  params: Promise<{ id: string }>;
};

export default async function Page({ params }: Props) {
   
  return (
    <>
      <Header />
      <PageHeroSection params={params} />
      <DateSelector />
      <TimeSelector />
    </>
  );
}
