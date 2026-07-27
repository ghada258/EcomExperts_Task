import { useState } from "react";
import Plus from "../../assets/icons/plusIcon.svg";
import Minus from "../../assets/icons/minusIcon.svg";

const QuantitySelector =  ({
  count,
  onIncrease,
  onDecrease,
}) => {

  return (
    <div className="flex items-center gap-3">
      
        <button
            onClick={(e) => {
                e.stopPropagation();
                 onDecrease();
            }}
        className="w-5 h-5 rounded flex justify-center items-center cursor-pointer bg-[#F0F4F7] text-lg text-[#A0A0A0] focus:outline-none"
      >
        <img src={Minus} alt="Camera" className="w-2 h-2" />
      </button>

      <span className="font-medium">{count}</span>

      <button
            onClick={(e) => {
                e.stopPropagation();
                 onIncrease();
            }}
            className="w-5 h-5 flex justify-center items-center rounded cursor-pointer bg-[#F0F4F7] text-lg"
            >
        <img src={Plus} alt="Camera" className="w-2 h-2" />
      </button>
    </div>
  );
};

export default QuantitySelector;