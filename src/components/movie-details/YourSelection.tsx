import { Armchair, ArrowRight } from "lucide-react";
import { HallId } from "@/src/constants/halls";
import { HALLS } from "@/src/constants/halls";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { BookingConfirm } from "./BookingConfirm";
import { useState } from "react";

type Props = {
  selectedSeats: string[];
  hall: HallId;
  selectedDate: Date;
  time: string | undefined;
  movieTitle: string;
  movieId: string;
  poster_path: string | null;
};

export const YourSelection = ({
  selectedSeats,
  hall,
  selectedDate,
  time,
  movieTitle,
  movieId,
  poster_path,
}: Props) => {
  const hallInfo = HALLS[hall];
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const totalPrice = selectedSeats.reduce((total, seat) => {
    const isVip = hallInfo.vipRows.includes(seat[0]);
    return total + (isVip ? 40000 : 20000);
  }, 0);

  const date = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(selectedDate);

  return (
    <div className="text-black dark:bg-[#171717] w-75 h-full border border-[#383838] rounded-3xl p-8 dark:text-white">
      <div className="flex items-center gap-3 text-sm font-semibold">
        <Armchair size={18} />
        Your selection
      </div>

      <p className="text-muted-foreground mt-5 text-sm">
        {date} · {time || "Choose a showtime"} · Hall {hall}
      </p>

      {selectedSeats.length === 0 ? (
        <p className="text-muted-foreground mt-5 text-sm">
          Your perfect seats are waiting.
        </p>
      ) : (
        <div className="flex flex-wrap gap-3 mt-8">
          {selectedSeats.map((seat) => {
            const isVip = hallInfo.vipRows.includes(seat[0]);
            const price = isVip ? 40000 : 20000;

            return (
              <div
                key={seat}
                className="border border-[#525252] rounded-xl px-3 py-2.25 text-xs"
              >
                {seat} · ₮ {price.toLocaleString()}
              </div>
            );
          })}
        </div>
      )}

      <div className="border-t border-[#383838] mt-5 pt-8 flex justify-between items-center">
        <p className="text-muted-foreground text-sm ">
          {selectedSeats.length} seats
        </p>

        <p className="text-2xl font-bold">₮ {totalPrice.toLocaleString()}</p>
      </div>

      <Dialog
        open={open}
        onOpenChange={(value) => {
          setOpen(value);
          if (!value) {
            setError("");
          }
        }}
      >
        <DialogTrigger
          disabled={!time || selectedSeats.length === 0}
          className="w-full mt-5 text-sm py-2.5 px-18 flex border rounded-xl bg-black text-white dark:bg-white dark:text-black"
        >
          Continue <ArrowRight className="ml-2" />
        </DialogTrigger>

        <DialogContent className="sm:max-w-130 overflow-y-auto">
          <BookingConfirm
            selectedSeats={selectedSeats}
            hall={hall}
            selectedDate={selectedDate}
            time={time}
            totalPrice={totalPrice}
            movieTitle={movieTitle}
            movieId={movieId}
            poster_path={poster_path}
          />
        </DialogContent>
      </Dialog>

      <p className="text-center text-muted-foreground mt-5 text-[10px]">
        Seats are reserved when you confirm your booking.
      </p>
    </div>
  );
};
