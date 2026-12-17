"use client";

import { useEffect, useState } from "react";
import { DateSelector } from "./DateSelector";
import { TimeSelector } from "./TimeSelector";
import { ScreenSeats } from "./seats/ScreenSeats";
import { HallId } from "@/src/constants/halls";
import { YourSelection } from "./YourSelection";
import { Armchair } from "lucide-react";
import { FindingSeats } from "./FindingSeats";
import { readSeats } from "@/src/libs/cloud-storage";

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
  const [bookedSeats, setBookedSeats] = useState<string[]>([]);
  const [isFinding, setIsFinding] = useState(false);

  useEffect(() => {
    if (!selectedTime) return;

    let cancelled = false;

    const fetchBookedSeats = async () => {
      setIsFinding(true);
      setSelectedSeats([]);

      try {
        const seats = await readSeats(
          props.movieId,
          selectedDate.toISOString(),
          selectedTime,
        );
        if (!cancelled) {
          setBookedSeats(seats);
        }
      } catch (error) {
        console.error(error);

        if (!cancelled) {
          setBookedSeats([]);
        }
      } finally {
        if (!cancelled) {
          setIsFinding(false);
        }
      }
    };

    fetchBookedSeats();

    return () => {
      cancelled = true;
    };
  }, [props.movieId, selectedDate, selectedTime]);

  return (
    <div className="w-full min-w-0">
      <DateSelector
        selectedDate={selectedDate}
        onDateChange={(date) => {
          setSelectedDate(date);
          setSelectedTime(undefined);
          setSelectedSeats([]);
          setBookedSeats([]);
          setIsFinding(true);
        }}
      />

      <TimeSelector
        time={props.time}
        selectedDate={selectedDate}
        onTimeChange={(time) => {
          setSelectedTime(time);
          setSelectedSeats([]);
        }}
      />

      <div className="flex flex-col md:flex-row items-stretch gap-6 md:gap-8 w-full min-w-0">
        {selectedDate && selectedTime ? (
          isFinding ? (
            <FindingSeats />
          ) : (
            <ScreenSeats
              {...props}
              selectedSeats={selectedSeats}
              setSelectedSeats={setSelectedSeats}
              bookedSeats={bookedSeats}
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
