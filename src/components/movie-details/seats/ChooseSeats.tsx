
type Props = {
  seatId: string;
  isSelected: boolean;
  isBooked: boolean;
  onClick: () => void;
  isVip: boolean;
};

export const ChooseSeats = ({
  seatId,
  isSelected,
  isBooked,
  onClick,
  isVip,
}: Props) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={isBooked}
      className={`size-8 rounded-t-[10px] rounded-b-sm text-[10px] border-b-3 transition
        ${
          isBooked
            ? "cursor-not-allowed border-[#525252] bg-[#252525] text-[#71717B]"
            : isSelected
              ? "border-white bg-black text-white dark:bg-white dark:text-black"
              : isVip
                ? "border-amber-600/70 bg-amber-500/20 text-black dark:text-amber-200 hover:bg-amber-500/30"
                : "border-[#525252] bg-[#71717B33] hover:bg-muted-foreground"
        }`}
    >
      {isBooked ? "×" : seatId.slice(1)}
    </button>
  );
};
