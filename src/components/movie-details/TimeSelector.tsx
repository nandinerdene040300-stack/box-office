"use client";

import { Button } from "@/components/ui/button";
import { isToday } from "date-fns";

type Props = {
  time: string | undefined;
  selectedDate: Date;
};

export const TimeSelector = ({ time, selectedDate }: Props) => {
  if (!time) return null;

  const [hours, minutes] = time.split(":").map(Number);
  const now = new Date();

  const isStarted =
    isToday(selectedDate) &&
    (hours < now.getHours() ||
      (hours === now.getHours() && minutes <= now.getMinutes()));

  return (
    <div className="py-8 text-white">
      <Button
        variant="outline"
        disabled={isStarted}
        className="flex gap-2"
      >
        {time}
        {isStarted && <span>Started</span>}
      </Button>
    </div>
  );
};