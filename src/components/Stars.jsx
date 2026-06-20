// Stars — pure presentational component
// Renders a star rating from the `rating` prop (e.g. 4.5)

function Stars({ rating }) {
  const full  = Math.floor(rating)
  const empty = 5 - full

  return (
    <div className="stars">
      {'★'.repeat(full)}{'☆'.repeat(empty)}
      <span>({rating})</span>
    </div>
  )
}

export default Stars
