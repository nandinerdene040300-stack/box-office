"use client";

import { Button } from "@/components/ui/button"; 
import { HallId, hallIds } from "@/src/constants/halls";


type HallFilterProps = {
  value: HallId | "All halls";
  onChange: (hall: HallId | "All halls") => void;
};

export const HallFilter = ({value, onChange}: HallFilterProps) => {
  return (
    <div className="">
      <div className="flex gap-2">
        {["All halls", ...hallIds].map((hall) => (
          <Button key={hall} variant={value === hall ? "default" : "outline"} onClick={() => onChange(hall as HallId)} className="rounded-xl">{hall === "All halls" ? "All halls" : `Hall ${hall}`}</Button>
        ))}
      </div>
    </div>
  )
}
