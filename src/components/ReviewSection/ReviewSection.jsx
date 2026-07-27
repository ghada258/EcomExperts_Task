import React from 'react'
import ReviewItem from '../ReviewItem/ReviewItem'

const ReviewSection = ({
  title,
  reviewItems,
  onIncrease,
  onDecrease,
}) => {
  return (
    <div className="mt-6">
      <span className="text-xs text-[#484848] uppercase">
        {title}
      </span>

      <div className="mt-3 flex flex-col gap-3">
      {reviewItems.map(item => (
            <ReviewItem
                key={`${item.productId}-${item.color}`}
                item={item}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
            />
            ))}
        </div>
    </div>
  )
}

export default ReviewSection