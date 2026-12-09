"use client"
import { useState } from "react";
import {  HALLS } from "@/src/constants/halls";
import { BookingSelectorProps } from "../BookingSelectors";
import { SeatLayout } from "./SeatLayout";

type Props = BookingSelectorProps & {
  selectedSeats: string[];
  setSelectedSeats: React.Dispatch<React.SetStateAction<string[]>>;
};
export const ScreenSeats = (props: BookingSelectorProps) => {
  const hall = HALLS[props.hall];



  const handleSeatClick = (seatId: string) => {
if (props.selectedSeats.includes(seatId)) {
    props.setSelectedSeats(
      props.selectedSeats.filter((seat) => seat !== seatId)
    );
  } else {
    if (props.selectedSeats.length >= 8) return;
    props.setSelectedSeats([...props.selectedSeats, seatId]);
  }
  };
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
       <SeatLayout hall={hall} selectedSeats={props.selectedSeats} onSeatClick={handleSeatClick}/>
   
      <p className="text-[#A1A1A1] text-[10px] flex justify-center pt-5">
        {} Standard ₮ 20,000 · Select up to 8 · Use arrow keys to move between
        seats
      </p>
    </div>
  );
};
