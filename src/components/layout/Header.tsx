import { ThemeToggle } from "../ThemeToggle";
import { Clapperboard, ScanLine } from "lucide-react";
import Link from "next/link";

export const Header = () => {
  return (
    <div className="w-full h-16 px-5 sticky flex justify-between items-center top-0 z-40 border-b border-[#525252] bg-background/80 backdrop-blur-xl sm:px-8">
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="size-9.5 bg-[#9F0712] rounded-xl flex justify-center items-center"
        >
          <Clapperboard className="text-white" />
        </Link>
        <div className="font-bold text-2xl">Box Office</div>
      </div>
      <div className="flex items-center gap-2">
        <Link href="/" className="text-sm">
          Now showing
        </Link>
        <Link href="/scan">
          <ScanLine size={16}/>
        </Link>
        <ThemeToggle />
      </div>
    </div>
  );
};
