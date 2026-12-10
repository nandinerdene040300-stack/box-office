"use client";

import { Play } from "lucide-react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@/components/ui/popover";

type Props = {
  videoKey?: string;
  title: string;
};

export const TrailerDetail = ({ videoKey, title }: Props) => {
  if (!videoKey) {
    return (
      <button
        disabled
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl"
      >
        <Play /> Watch trailer
      </button>
    );
  }

  return (
    <Popover>
      <PopoverTrigger className="flex border px-2.5 py-1.5 rounded-lg items-center gap-1.5 text-sm font-medium">
        <Play size={16}/> Watch trailer
      </PopoverTrigger>
      <PopoverContent className="border-white ">
        <iframe
          className="aspect-video w-full rounded-lg"
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoKey)}`}
          title={`${title} trailer`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </PopoverContent>
    </Popover>
  );
};
