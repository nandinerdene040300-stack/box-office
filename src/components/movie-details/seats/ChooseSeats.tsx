import { Button } from "@base-ui/react";

type Props = {
  seatId: string;
  isSelected: boolean;
  onClick: () => void;
  isVip: boolean;
};

export const ChooseSeats = ({ seatId, isSelected, onClick, isVip }: Props) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`size-8 rounded-t-[10px] rounded-b-sm text-[10px] border-b-3 hover:bg-muted-foreground ${
        isSelected
          ? "bg-black text-white dark:bg-white border-white dark:text-black"
          : "bg-[#71717B33] border-[#525252]"
      } ${isVip ? "bg-amber-500/20 border-amber-600/70 dark:text-amber-200" : "bg-[#71717B33]"}`}
    >
      {seatId.slice(1)}
    </button>
  );
};
