import React from "react";
import Cam from "../../assets/images/cam.svg";

const ProductColor = ({ color, isSelected, onClick }) => {
  return (
    <div
        onClick={(e) => {
            e.stopPropagation();
            onClick();
            }}
      className={`flex items-center justify-center w-16 rounded-xs px-[3px] py-[1px] cursor-pointer border transition-colors ${
        isSelected
          ? "border-[#0AA288] bg-[#1DF0BB0A]"
          : "border-[#CCCCCC] bg-white"
      }`}
    >
      <img src={Cam} alt={color} className="w-7 h-7" />
      <span className="text-[10px] text-[#1F1F1F] font-medium">{color}</span>
    </div>
  );
};

export default ProductColor;