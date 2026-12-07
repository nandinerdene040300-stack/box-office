"use client";
import { useState } from "react";

type TimeSelectorProps = {
  time: string;
}

export const TimeSelector = ({time}: TimeSelectorProps) => {
const [selectedTime, setSelectedTime] = useState(time)
  return (
    <div>
      <button onClick={() => setSelectedTime(time)} >{time}</button>
    </div>
  )
}
