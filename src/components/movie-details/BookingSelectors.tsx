"use client";

import { useState } from "react";
import { DateSelector } from "./DateSelector";
import { TimeSelector } from "./TimeSelector";
import { ScreenSeats } from "./seats/ScreenSeats";
import { HallId } from "@/src/constants/halls";
import { YourSelection } from "./YourSelection";
import { Armchair } from "lucide-react";
import { FindingSeats } from "./FindingSeats";

export type BookingSelectorProps = {
  time: string | undefined;
  hall: HallId;
  movieTitle: string;
  movieId: string;
  poster_path: string | null;
};

export const BookingSelectors = (props: BookingSelectorProps) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | undefined>();
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [isFinding, setIsFinding] = useState(false);

  return (
    <div className="px-10 py-12">
      <DateSelector
        selectedDate={selectedDate}
        onDateChange={(date) => {
          setSelectedDate(date);
          setSelectedTime(undefined);
          setIsFinding(true);
        }}
      />

      <TimeSelector
        time={props.time}
        selectedDate={selectedDate}
        onTimeChange={(time) => {
          setSelectedTime(time);
          setIsFinding(true);
          setTimeout(() => {
            setIsFinding(false);
          }, 1000);
        }}
      />

      <div className="flex items-center gap-8">
        {selectedDate && selectedTime ? (
          isFinding ? (
            <FindingSeats />
          ) : (
            <ScreenSeats
              {...props}
              selectedSeats={selectedSeats}
              setSelectedSeats={setSelectedSeats}
            />
          )
        ) : (
          <div className="border-dashed border w-full border-[#383838] rounded-[8px] py-25.25 px-4 flex flex-col items-center gap-2">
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
          movieTitle={props.movieTitle}
          movieId={props.movieId}
          poster_path={props.poster_path}
        />
      </div>
    </div>
  );
};
