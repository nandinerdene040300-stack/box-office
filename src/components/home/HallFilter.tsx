"use client";

import { Button } from "@/components/ui/button"; 
import { HallId, hallIds } from "@/src/constants/halls";
import { SlidersVertical } from "lucide-react";


type HallFilterProps = {
  value: HallId | "All halls";
  onChange: (hall: HallId | "All halls") => void;
};

export const HallFilter = ({value, onChange}: HallFilterProps) => {
  return (
      <div className="flex flex-wrap items-center gap-2 border-b pb-5">
        {["All halls", ...hallIds].map((hall) => (
          <Button key={hall} variant={value === hall ? "default" : "outline"} onClick={() => onChange(hall as HallId)} className="rounded-xl">{hall === "All halls" ? "All halls" : `Hall ${hall}`}</Button>
        ))}
      </div>
  )
}
