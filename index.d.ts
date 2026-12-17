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
  genres: { name: string }[];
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

type Ticket = {
  ticketId: string;
  fullName: string;
  phoneNumber: string;
  movieTitle: string;
  date: string;
  time: string | undefined;
  hall: string;
  seats: string[];
  totalPrice: number;
  poster_path: string | null;
  status: "pending" | "checked-in";
};

type Seats = {
  movieId: string;
  date: string;
  time: string | undefined;
  seats: string[];
};
