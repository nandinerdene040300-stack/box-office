type Hall = {
  rows: number;
  columns: number;
  removed: string[];
  vipRows: string[];
  aislesAfter: number[];
};

type Movie = {
  id: number;
  title: string;
  genres: {
     id: number;
  name: string;
  }[];
  genre_ids: number[];
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: number;
  hall: string;
  overview: string;
  time: string;
  runtime: number;
  credits?: {
    cast: { id: number; name: string }[];
  };
  videos?: {
    results: { key: string; type: string; site: string }[];
  };
};
