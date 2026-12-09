import { Armchair, ArrowRight } from "lucide-react";
import { HallId } from "@/src/constants/halls";
import { HALLS } from "@/src/constants/halls";
import { Button } from "@/components/ui/button";


type Props = {
  selectedSeats: string[];
  hall: HallId;
  selectedDate: Date;
  time: string | undefined;
};

export const YourSelection = ({
  selectedSeats,
  hall,
  selectedDate,
  time,
}: Props) => {
  const hallInfo = HALLS[hall];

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
    <div className="bg-[#171717] w-[300px] h-full border border-[#383838] rounded-3xl p-8 text-white">
      <div className="flex items-center gap-3 text-sm font-semibold">
        <Armchair size={18}/>
        Your selection
      </div>

      <p className="text-[#A1A1A1] mt-5 text-sm">
        {date} · {time} · Hall {hall}
      </p>

      {selectedSeats.length === 0 ? (
        <p className="text-[#A1A1A1] mt-5 text-sm">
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
                className="border border-[#525252] rounded-xl px-4 py-3"
              >
                {seat} · ₮ {price.toLocaleString()}
              </div>
            );
          })}
        </div>
      )}

      <div className="border-t border-[#383838] mt-5 pt-8 flex justify-between items-center">
        <p className="text-[#A1A1A1] text-sm ">
          {selectedSeats.length} seats
        </p>

        <p className="text-2xl font-bold">
          ₮ {totalPrice.toLocaleString()}
        </p>
      </div>

      <Button
        disabled={selectedSeats.length === 0}
        className="w-full mt-5 text-sm py-4 px-25"
      >
        Continue <ArrowRight className="ml-2" />
      </Button>

      <p className="text-center text-[#A1A1A1] mt-5 text-[10px]">
        Seats are reserved when you confirm your booking.
      </p>
    </div>
  );
};
