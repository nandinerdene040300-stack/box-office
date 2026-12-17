type NowShowingProps = {
  movieCount: number;
};

export default function NowShowing({ movieCount }: NowShowingProps) {
  return (
    <div>
      <h2 className="text-3xl font-bold flex items-center gap-3">Now showing<span className="text-sm text-[#737373] font-normal">{movieCount} movies</span></h2>
    </div>
  );
}
