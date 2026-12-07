"use client";

import { useState } from "react";
import { DateSelector } from "./DateSelector";
import { TimeSelector } from "./TimeSelector";
import { ScreenSeats } from "./ScreenSeats";


type BookingSelectorProps = {
  time: string | undefined;
};

export const BookingSelectors = ({ time }: BookingSelectorProps) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  return (
    <>
      <DateSelector
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
      />

      <TimeSelector
        time={time}
        selectedDate={selectedDate}
      />

    {/* <ScreenSeats /> */}
    </>
  );
};