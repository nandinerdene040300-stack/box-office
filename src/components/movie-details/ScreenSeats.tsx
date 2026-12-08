import { hallIds, HALLS } from "@/src/constants/halls";
import { BookingSelectorProps, BookingSelectors } from "./BookingSelectors";

export const ScreenSeats = (props: BookingSelectorProps) => {
  const hall = HALLS[props.hall];
  return (
    <div>
      <div className="flex gap-3 mb-6 mt-12.5 justify-between">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-full bg-[#E5E5E51A] flex justify-center items-center text-xs font-semibold">
            02
          </div>
          <div className="text-xl font-semibold ">Find your favorite seat</div>
        </div>
        <span className="text-[#A1A1A1] text-xs ">Hall {props.hall}</span>
      </div>
      <div className="space-y-3 bg-[#171717] border border-[#525252] rounded-4xl flex flex-col justify-center items-center gap-3 px-4 py-10">
        <div className="mx-auto mb-10 w-4/5 pt-10">
          <div className="h-8 rounded-t-full border-t-2 border-primary/60 bg-linear-to-b from-primary/10 to-transparent">
            <p className="text-center text-xs tracking-widest text-muted-foreground pt-4">
              SCREEN THIS WAY
            </p>
          </div>
        </div>
        {Array.from({ length: hall.rows }, (_, index) => {
          const rowLabel = String.fromCharCode(65 + index);
          return (
            <div
              className="flex gap-2 justify-center items-center"
              key={`row-${index}`}
            >
              {rowLabel}
              {Array.from({ length: hall.columns }, (_, columnIndex) => {
                return (
                  <button
                    className="size-8 border flex justify-center items-center text-[10px] font-medium bg-[#71717B33] rounded-t-[10px] rounded-b-sm hover:bg-[#71717B]"
                    key={`column-${index}`}
                  >
                    {columnIndex + 1}
                  </button>
                );
              })}
              {rowLabel}
            </div>
          );
        })}
      </div>
      <p className="text-[#A1A1A1] text-[10px] flex justify-center pt-5">{} Standard ₮ 20,000 · Select up to 8 · Use arrow keys to move between seats</p>
    </div>
  );
};
