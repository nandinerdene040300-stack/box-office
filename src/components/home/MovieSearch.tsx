import { Search } from "lucide-react"

type MovieSearchProps = {
  value: string;
  onChange: (value: string) => void;
}
export const MovieSearch = ({value, onChange}: MovieSearchProps) => {
  return (
    <div className="flex justify-center items-end">
    <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2"/>
        <input placeholder="Find your next movie…" value={value} onChange={(e) => onChange(e.target.value)} className="border-[#525252] border rounded-[22px] pt-[13.9px] pr-26.25 pb-[11.9px] pl-12">
        </input>
    </div>
    </div>
  )
}
