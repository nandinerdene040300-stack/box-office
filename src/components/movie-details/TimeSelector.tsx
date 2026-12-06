"use client";
import { useState } from "react";
import { SHOWTIMES } from "@/src/constants/halls";

export const TimeSelector = () => {
const [selectedTime, setSelectedTime] = useState(SHOWTIMES[0])
  return (
    <div>{SHOWTIMES.map((time) => (
      <button onClick={() => setSelectedTime(time)} >{time}</button>
    ))}</div>
  )
}
