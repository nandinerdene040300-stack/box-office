import { ChooseSeats } from "./ChooseSeats";

type Props = {
  hall: Hall;
  selectedSeats: string[];
  bookedSeats: string[];
  onSeatClick: (seatId: string) => void;
};

export const SeatLayout = ({
  hall,
  selectedSeats,
  bookedSeats,
  onSeatClick,
}: Props) => {
  // return (
  //   <div className="overflow-x-scroll space-y-3 dark:bg-[#171717] border dark:border-[#525252] rounded-4xl flex flex-col justify-center items-center gap-3 px-4 py-10">
  //     <div className="mx-auto mb-10 w-4/5 pt-10 ">
  //       <div className="h-8 rounded-t-full border-t-2 border-primary/60 bg-linear-to-b from-primary/10 to-transparent">
  //         <p className="text-center text-xs tracking-widest text-muted-foreground pt-4">
  //           SCREEN THIS WAY
  //         </p>
  //       </div>
  //     </div>

  //     {Array.from({ length: hall.rows }, (_, index) => {
  //       const rowLabel = String.fromCharCode(65 + index);
  //       const isVip = hall.vipRows.includes(rowLabel);
  //       return (
  //         <div
  //           className={`flex gap-2 justify-center items-center rounded-xl ${
  //             hall.vipRows.includes(rowLabel) ? "bg-[#F59E0B]/15" : ""
  //           }`}
  //           key={`row-${index}`}
  //         >
  //           <div className="w-10 text-center">
  //             <span className="">{rowLabel}</span>
  //             {hall.vipRows.includes(rowLabel) && (
  //               <span>
  //                 <span className="block text-xs font-bold text-amber-800 dark:text-yellow-400">
  //                   VIP
  //                 </span>
  //               </span>
  //             )}
  //           </div>
  //           {Array.from({ length: hall.columns }, (_, columnIndex) => {
  //             const seatId = `${rowLabel}${columnIndex + 1}`;
  //             if (hall.removed.includes(seatId)) {
  //               return null;
  //             }

  //             const hasAisle = hall.aislesAfter.includes(columnIndex + 1);
  //             const isSelected = selectedSeats.includes(seatId);
  //             const isBooked = bookedSeats.includes(seatId);

  //             if (isBooked) {
  //               console.log("BOOKED SEAT FOUND:", seatId);
  //             }

  //             return (
  //               <div
  //                 key={`column-${columnIndex}`}
  //                 className={hasAisle ? "mr-6" : ""}
  //               >
  //                 <ChooseSeats
  //                   seatId={seatId}
  //                   isSelected={isSelected}
  //                   onClick={() => onSeatClick(seatId)}
  //                   isVip={isVip}
  //                   isBooked={isBooked}
  //                 />
  //               </div>
  //             );
  //           })}
  //           {rowLabel}
  //         </div>
  //       );
  //     })}
  //   </div>
  // );


return (
  <div className="w-full min-w-0 overflow-x-auto">
    <div className="min-w-max space-y-3 dark:bg-[#171717] border dark:border-[#525252] rounded-4xl flex flex-col justify-center items-center gap-3 px-4 py-8 md:py-10">
      <div className="mx-auto mb-10 w-4/5 pt-10">
        <div className="h-8 rounded-t-full border-t-2 border-primary/60 bg-linear-to-b from-primary/10 to-transparent">
          <p className="text-center text-xs tracking-widest text-muted-foreground pt-4">
            SCREEN THIS WAY
          </p>
        </div>
      </div>

      {Array.from({ length: hall.rows }, (_, index) => {
        const rowLabel = String.fromCharCode(65 + index);
        const isVip = hall.vipRows.includes(rowLabel);

        return (
          <div
            className={`flex gap-2 justify-center items-center rounded-xl ${
              isVip ? "bg-[#F59E0B]/15" : ""
            }`}
            key={`row-${index}`}
          >
            <div className="w-10 shrink-0 text-center">
              <span>{rowLabel}</span>
              {isVip && (
                <span className="block text-xs font-bold text-amber-800 dark:text-yellow-400">
                  VIP
                </span>
              )}
            </div>

            {Array.from({ length: hall.columns }, (_, columnIndex) => {
              const seatId = `${rowLabel}${columnIndex + 1}`;

              if (hall.removed.includes(seatId)) return null;

              const hasAisle = hall.aislesAfter.includes(columnIndex + 1);
              const isSelected = selectedSeats.includes(seatId);

              return (
                <div
                  key={`column-${columnIndex}`}
                  className={hasAisle ? "mr-6" : ""}
                >
                  <ChooseSeats
                    seatId={seatId}
                    isSelected={isSelected}
                    onClick={() => onSeatClick(seatId)}
                    isVip={isVip}
                    isBooked={bookedSeats.includes(seatId)}
                  />
                </div>
              );
            })}
            {rowLabel}
          </div>
        );
      })}
    </div>
  </div>
);

};




