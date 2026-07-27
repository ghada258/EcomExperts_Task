import React from 'react'
import ReviewItem from '../ReviewItem/ReviewItem'

const ReviewSection = ({
  title,
  reviewItems,
  onIncrease,
  onDecrease,
}) => {
  return (
    <div className="">
      <span className="text-xs text-[#A8B2BD] uppercase">
        {title}
      </span>

      <div className="mt-2 flex flex-col gap-3">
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