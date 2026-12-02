
type NowShowingProps = {
  movieCount: number;
};

export default function NowShowing({
  movieCount,
}: NowShowingProps) {
  return (
    <div className="flex items-center gap-3 mt-12 mb-8">
      <h2 className="text-3xl font-bold">
        Now showing
      </h2>

      <span className="text-sm text-[#737373]">
        {movieCount} movies
      </span>
    </div>
  );
}


