
"use client";

import { useState } from "react";

const halls = [
  "All halls",
  "Hall A",
  "Hall B",
  "Hall C",
  "Hall D",
  "Hall E",
];

export default function HallFilter() {
  const [selectedHall, setSelectedHall] = useState("All halls");

  return (
    <div className="flex items-center gap-2 mb-8">
      {halls.map((hall) => (
        <button
          key={hall}
          onClick={() => setSelectedHall(hall)}
          className={`rounded-full border pl-3 pt-[6.71px] pr-[9.16px] pb-[4.71px] transition-colors text-xs font-medium ${
            selectedHall === hall
              ? "bg-black text-white border-[#D6D3D1] dark:bg-white dark:text-black dark:border-white"
              : "bg-white text-black hover:bg-gray-100 dark:bg-gray-950 dark:text-white dark:border-gray-700 dark:hover:bg-gray-800"
          }`}
        >
          {hall}
        </button>
      ))}
    </div>
  );
}
