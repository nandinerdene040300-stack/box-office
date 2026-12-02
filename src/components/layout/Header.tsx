import { ThemeToggle } from "../ThemeToggle";
import { Clapperboard } from "lucide-react";

export const Header = () => {
  return (
    <div className="w-full h-16.25 flex justify-between items-center top-0 z-40 border-b">
      <div className="flex justify-center gap-2">
        <div className="size-9.5 bg-[#9F0712] rounded-xl flex justify-center items-center">
          <Clapperboard className="text-white" />
        </div>
        <div className="font-bold text-2xl">Box Office</div>
      </div>

      <ThemeToggle />
    </div>
  );
};
