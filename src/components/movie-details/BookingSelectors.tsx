"use client";

import { useState } from "react";
import { DateSelector } from "./DateSelector";
import { TimeSelector } from "./TimeSelector";
import { ScreenSeats } from "./ScreenSeats";
import { HallId } from "@/src/constants/halls";
import { ChooseSeat } from "./ChooseSeat";

export type BookingSelectorProps = {
  time: string | undefined;
  hall: HallId;
};

export const BookingSelectors = (props: BookingSelectorProps) => {
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  return (
    <>
      <DateSelector
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
      />

      <TimeSelector time={props.time} selectedDate={selectedDate} />
     <div className="flex">
       <ScreenSeats {...props} />
      {/* <ChooseSeat/> */}
     </div>
    </>
  );
};
