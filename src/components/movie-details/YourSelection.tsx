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

  const [step, setStep] = useState<"review" | "confirm">("review");

 
return (
    <Dialog
      open={open}
      onOpenChange={(value) => {
        setOpen(value);

        if (!value) {
          setError("");
          setStep("review");
        }
      }}
    >
      <>
       
        <div className="hidden md:block text-black dark:bg-[#171717] w-75 h-full border border-[#383838] rounded-3xl p-8 dark:text-white">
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
            <p className="text-muted-foreground text-sm">
              {selectedSeats.length} seats
            </p>

            <p className="text-2xl font-bold">
              ₮ {totalPrice.toLocaleString()}
            </p>
          </div>

          <DialogTrigger
            disabled={!time || selectedSeats.length === 0}
            onClick={() => setStep("confirm")}
            className="w-full mt-5 text-sm py-2.5 flex justify-center items-center border rounded-xl bg-black text-white dark:bg-white dark:text-black"
          >
            Continue <ArrowRight className="ml-2" />
          </DialogTrigger>

          <p className="text-center text-muted-foreground mt-5 text-[10px]">
            Seats are reserved when you confirm your booking.
          </p>
        </div>

      
        <div className="md:hidden fixed bottom-0 left-0 z-40 w-full bg-black border-t border-[#383838] p-4 text-white">
          <p className="text-lg">
            ₮ {totalPrice.toLocaleString()}
          </p>

          <p className="text-muted-foreground mb-6">
            {selectedSeats.length} seat selected
          </p>

          <button
            disabled={!time || selectedSeats.length === 0}
            onClick={() => {
              setStep("review");
              setOpen(true);
            }}
            className="w-full rounded-xl bg-white text-black py-4 font-medium disabled:opacity-50"
          >
            Review seats <ArrowRight className="inline ml-2" />
          </button>
        </div>


        <DialogContent
          className={
            step === "review"
              ? "fixed left-0 top-auto bottom-0 translate-x-0 translate-y-0 w-full max-w-none rounded-t-3xl rounded-b-none p-6 sm:left-[50%] sm:top-[50%] sm:bottom-auto sm:translate-x-[-50%] sm:translate-y-[-50%] sm:max-w-130 sm:rounded-2xl"
              : "sm:max-w-130 max-h-[90vh] overflow-y-auto"
          }
        >
          {step === "review" ? (
            <>
              <h2 className="text-2xl font-semibold">
                Your movie night
              </h2>

              <div className="mt-10">
                <div className="flex items-center gap-3 font-semibold">
                  <Armchair className="text-white" />
                  Your selection
                </div>

                <p className="text-muted-foreground mt-8">
                  {date} · {time} · Hall {hall}
                </p>

                <div className="flex flex-wrap gap-3 mt-8">
                  {selectedSeats.map((seat) => {
                    const isVip = hallInfo.vipRows.includes(seat[0]);
                    const price = isVip ? 40000 : 20000;

                    return (
                      <div
                        key={seat}
                        className="border border-white rounded-xl px-3 py-3 text-sm"
                      >
                        {seat} · ₮ {price.toLocaleString()}
                      </div>
                    );
                  })}
                </div>

                <div className="border-t border-[#383838] mt-8 pt-8 flex justify-between items-center">
                  <p className="text-muted-foreground">
                    {selectedSeats.length} seat
                  </p>

                  <p className="text-3xl font-bold">
                    ₮ {totalPrice.toLocaleString()}
                  </p>
                </div>

                <button
                  onClick={() => setStep("confirm")}
                  className="w-full mt-8 rounded-xl bg-white text-black py-4 font-medium"
                >
                  Continue <ArrowRight className="inline ml-2" />
                </button>

                <p className="text-center text-muted-foreground mt-8 text-sm">
                  Seats are reserved when you confirm your booking.
                </p>
              </div>
            </>
          ) : (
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
          )}
        </DialogContent>
      </>
    </Dialog>
  );
};


