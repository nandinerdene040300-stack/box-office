import { Search } from "lucide-react"

type MovieSearchProps = {
  value: string;
  onChange: (value: string) => void;
}
export const MovieSearch = ({value, onChange}: MovieSearchProps) => {
  return (
    <div>
    <div className="relative w-full sm:w-72">
        <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#525252]"/>
        <input placeholder="Find your next movie…" value={value} onChange={(e) => onChange(e.target.value)} className="border-[#525252] border rounded-[22px] px-10 py-3 text-sm">
        </input>
    </div>
    </div>
  )
}
