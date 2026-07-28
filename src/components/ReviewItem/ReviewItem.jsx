import React from "react";
import Cam from "../../assets/images/cam.svg";
import QuantitySelector from "../QuantitySelector/QuantitySelector";

const ReviewItem = ({
item,
  onIncrease,
  onDecrease,}) => {

  return (
    <div className="flex justify-between items-center">

      <div className="flex items-center gap-3">
        <img
          src={item.image} 
          alt={item.name}
          className="w-[41px] h-[41px] bg-white rounded-[5px] object-contain"
        />

        <div>
         <span className="text-sm font-medium">
          {item.name}
        </span> 
        {/* <span className="text-xs text-gray-500">
            {item.color}
        </span> */}
        </div>

      
      </div>

      <div className="flex items-center gap-4">

        <QuantitySelector
          count={item.quantity}
          onIncrease={() => onIncrease(item.productId, item.variantIndex)}
          onDecrease={() => onDecrease(item.productId, item.variantIndex)}
          buttonClass="bg-white"
        />

        <div className="flex flex-col items-end">
          {item.oldPrice && (
            <span className="text-[#6F7882] line-through text-sm font-medium">
               ${item.oldPrice * item.quantity}
            </span>
          )}

          <span className="text-[#4E2FD2] font-semibold">
             {item.price === 0 ? "FREE" : `${item.price * item.quantity}`}
          </span>
        </div>

      </div>

    </div>
  );
};

export default ReviewItem;
