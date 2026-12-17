
import { HALLS } from "@/src/constants/halls";
import { BookingSelectorProps } from "../BookingSelectors";
import { SeatLayout } from "./SeatLayout";
import { SeatPrice } from "./SeatPrice";

type Props = BookingSelectorProps & {
  selectedSeats: string[];
  setSelectedSeats: React.Dispatch<React.SetStateAction<string[]>>;
  bookedSeats: string[];
};

export const ScreenSeats = (props: Props) => {
  const hall = HALLS[props.hall];

  const handleSeatClick = (seatId: string) => {
    // Өмнө захиалагдсан суудлыг сонгохгүй
    if (props.bookedSeats.includes(seatId)) return;

    if (props.selectedSeats.includes(seatId)) {
      props.setSelectedSeats(
        props.selectedSeats.filter((seat) => seat !== seatId),
      );
    } else {
      if (props.selectedSeats.length >= 8) return;

      props.setSelectedSeats([...props.selectedSeats, seatId]);
    }
  };

  return (
    <div>
      <div className="mb-6 mt-12.5 flex justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold dark:bg-[#E5E5E51A]">
            02
          </div>

          <div className="text-xl font-semibold">
            Find your favorite seat
          </div>
        </div>

        <span className="text-xs text-[#A1A1A1]">
          Hall {props.hall}
        </span>
      </div>

      <SeatLayout
        hall={hall}
        selectedSeats={props.selectedSeats}
        bookedSeats={props.bookedSeats}
        onSeatClick={handleSeatClick}
      />

      <SeatPrice hall={hall} />
    </div>
  );
};
