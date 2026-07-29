import { useState } from "react";
import Plus from "../../assets/icons/plusIcon.svg";
import Minus from "../../assets/icons/minusIcon.svg";
import disabledMinus from "../../assets/icons/disabledMinus.svg";

const QuantitySelector = ({
  count,
  onIncrease,
  onDecrease,
  buttonClass = "bg-[#F0F4F7]",
}) => {
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDecrease();
        }}
        disabled={count === 0}
        className={`w-5 h-5 rounded flex justify-center items-center
    ${
      count === 0
        ? "bg-white border-2 border-[#E6EBF0] cursor-not-allowed opacity-60"
        : `${buttonClass} cursor-pointer`
    }
  `}
      >
        <img   src={count === 0 ? disabledMinus : Minus} alt="Minus" className="w-2 h-2" />
      </button>

      <span className="font-medium">{count}</span>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onIncrease();
        }}
        className={` w-5 h-5 flex justify-center items-center rounded cursor-pointer ${buttonClass} text-lg `}
      >
        <img src={Plus} alt="Camera" className="w-2 h-2" />
      </button>
    </div>
  );
};

export default QuantitySelector;
