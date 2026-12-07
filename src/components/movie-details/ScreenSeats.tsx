import { HALLS } from "@/src/constants/halls"
import { BookingSelectors } from "./BookingSelectors";



export const ScreenSeats = (props: BookingSelectorProps) => {
    const hall = HALLS[props.hall];
  return (
    <div>
      {  Array.from({length:hall.rows},(_,index) => {
        const rowLabel= String.fromCharCode(65 + index)
            return <div key={`row-${index}`}>{rowLabel}
        </div>

        })}
    </div>
  )
}
