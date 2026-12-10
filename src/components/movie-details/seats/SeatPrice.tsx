import { HALLS } from "@/src/constants/halls";

type Props = {
  hall: (typeof HALLS)[keyof typeof HALLS];
};


export const SeatPrice = ({hall}: Props) => {
  return (
    <div>
      <div className="text-[#A1A1A1] text-[10px] flex justify-center pt-5 gap-2">
        <span className="size-3 bg-zinc-500/20 rounded"></span>Available
        <span className="size-3 bg-primary rounded"></span>Selected
        <span className="size-3 bg-zinc-800 rounded "></span>Taken
        <span className="size-3 bg-amber-500/20 rounded ring-1 ring-inset ring-amber-600/70"></span>
        VIP · ₮ 40,000
      </div>
      <div className="text-[#A1A1A1] text-[10px] flex justify-center pt-2">
        {hall.rows * hall.columns - hall.removed.length} Standard ₮ 20,000 · Select up to 8 · Use arrow keys to move
        between seats
      </div>
    </div>
  );
};
