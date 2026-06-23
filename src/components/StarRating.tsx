interface StarRatingProps {
  rating: number
  showValue?: boolean
  size?: 'sm' | 'md'
}

export function StarRating({ rating, showValue = true, size = 'sm' }: StarRatingProps) {
  const stars = Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1
    const filled = rating >= starValue - 0.25
    const half = !filled && rating >= starValue - 0.75

    return (
      <span
        key={index}
        className={`star ${filled ? 'star--filled' : half ? 'star--half' : 'star--empty'} star--${size}`}
        aria-hidden="true"
      >
        ★
      </span>
    )
  })

  return (
    <div className="star-rating">
      <div className="star-rating__stars">{stars}</div>
      {showValue && <span className="star-rating__value">({rating.toFixed(1)})</span>}
    </div>
  )
}
