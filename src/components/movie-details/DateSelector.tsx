"use client";
import { useState } from "react";
import { Button } from "@base-ui/react";
import { addDays, isToday, isTomorrow } from "date-fns";
import { ArrowLeft, TypeOutline } from "lucide-react";
import { format } from "date-fns";

export const DateSelector = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const today = new Date();
  const dates = Array.from({ length: 7 }, (_, index) => addDays(today, index));
  return (
    <div>
      <div className="flex justify-between">
        <div className="flex gap-3 mb-6">
          <div className="size-8 rounded-full bg-[#E5E5E51A] flex justify-center items-center text-xs font-semibold">
            01
          </div>
          <div className="text-xl font-semibold ">Pick your moment</div>
        </div>
        <div className="text-[#A1A1A1] text-xs">Asia/Ulaanbaatar</div>
      </div>
      <div className="space-x-2">
        {dates.map((date) => {
          const isSelected =
            format(date, "yyyy-MM-dd") === format(selectedDate, "yyyy-MM-dd");
          const dayName = isToday(date)
            ? "TODAY"
            : isTomorrow(date)
              ? "TOMORROW"
              : format(date, "EEE").toUpperCase();

          return (
            <Button
              key={format(date, "yyyy-MM-dd")}
              onClick={() => setSelectedDate(date)}
              className={`w-24 h-16 border border-[#525252] rounded-[14px] text-[10px] font-medium ${
                isSelected
                  ? "bg-white text-black hover:bg-gray-200"
                  : "bg-transparent text-white border-gray-700 hover:bg-white/10"
              }`}
              >
                {dayName}
              <span className="text-sm font-medium flex justify-center gap-1.5">
              {format(date, "MMM dd")}
              </span>
            </Button>
          );
        })}
      </div>
    </div>
  );
};
