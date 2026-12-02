type MovieFeedProps = {
    MovieFeed2: Movie[];
}

export const MovieFeed = ({MovieFeed2}: MovieFeedProps) => {
  return (
    <div>
        <div>{MovieFeed2.map((movie) => (
            
        ))}</div>
    </div>
  )
}
