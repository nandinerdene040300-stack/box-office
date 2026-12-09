"use client";

import { useState } from "react";
import { DateSelector } from "./DateSelector";
import { TimeSelector } from "./TimeSelector";
import { ScreenSeats } from "./seats/ScreenSeats";
import { HallId } from "@/src/constants/halls";
import { YourSelection } from "./YourSelection";
import { Armchair } from "lucide-react";

export type BookingSelectorProps = {
  time: string | undefined;
  hall: HallId;
    selectedSeats: string[];
  setSelectedSeats: React.Dispatch<React.SetStateAction<string[]>>;
  
};

export const BookingSelectors = (props: BookingSelectorProps) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | undefined>();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  return (
    <>
      <DateSelector
        selectedDate={selectedDate}
        onDateChange={(date) => {
          setSelectedDate(date);
          setSelectedTime(undefined);
        }}
      />

      <TimeSelector
        time={props.time}
        selectedDate={selectedDate}
        onTimeChange={setSelectedTime}
      />
      <div className="flex items-center">
        {selectedDate && selectedTime ? (
          <ScreenSeats {...props}
            selectedSeats={selectedSeats}
  setSelectedSeats={setSelectedSeats} />
        ) : (
          <div className="border-dashed border border-[#383838] rounded-[8px] py-[101px] px-4 flex flex-col items-center">
            <Armchair size={32} />
            <p className="font-semibold text-base">
              First, choose your showtime.
            </p>
            <p className="text-sm text-[#A1A1A1]">
              Then make yourself comfortable.
            </p>
          </div>
        )}
        <YourSelection
          selectedSeats={selectedSeats}
          hall={props.hall}
          selectedDate={selectedDate}
          time={selectedTime}
        />
      </div>
    </>
  );
};
