"use client";

import { Button } from "@/components/ui/button";
import { isToday } from "date-fns";

type Props = {
  time: string | undefined;
  selectedDate: Date;
  onTimeChange: (time: string) => void;
};

export const TimeSelector = ({ time, selectedDate, onTimeChange }: Props) => {
  if (!time) return null;


  const [hours, minutes] = time.split(":").map(Number);
  const now = new Date();

  const isStarted =
    isToday(selectedDate) &&
    (hours < now.getHours() ||
      (hours === now.getHours() && minutes <= now.getMinutes()));

  return (
    <div className="py-8 dark:text-white">
      <Button
        variant="outline"
        disabled={isStarted}
        onClick={() => onTimeChange(time)}
        className="flex gap-2"
      >
        {time}
        {isStarted && <span>Started</span>}
      </Button>
    </div>
  );
};