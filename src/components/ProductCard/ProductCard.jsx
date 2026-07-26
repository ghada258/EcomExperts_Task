import React, { useState } from "react";
import Cam from "../../assets/images/cam.svg";
import ProductColor from "../ProductColor/ProductColor";
import QuantitySelector from "../QuantitySelector/QuantitySelector";

const ProductCard = ({ isSelected, onClick }) => {
      const [selectedColor, setSelectedColor] = useState("White");
  return (
    <>
                <div
                onClick={onClick}
                className={`bg-white flex gap-5 rounded-[10px] p-3 max-w-[360px] border-2 cursor-pointer ${
                    isSelected
                    ? "border-[#4E2FD2B2]"
                    : "border-transparent"
                }`}
                >       
                 <div className="flex flex-col items-start">
          <div className=" font-semibold text-white px-1.5 py-0.5 text-xs bg-[#4E2FD2] rounded-[10px] flex justify-center items-center">
            Save 22%
          </div>
          <div>
            <img src={Cam} alt="Collapse" className="w-[101px] h-[137px] " />
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-[#1F1F1F]">Wyze Cam v4</span>
            <span className="font-semibold text-xs text-[#1F1F1FBF]">
              The clearest Wyze Cam ever made.{" "}
              <a href="#" className="text-[#0000EE] underline font-semibold">
                Learn More
              </a>{" "}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
              <ProductColor
                color="White"
                isSelected={selectedColor === "White"}
                onClick={() => setSelectedColor("White")}
            />

            <ProductColor
                color="Black"
                isSelected={selectedColor === "Black"}
                onClick={() => setSelectedColor("Black")}
            />

            <ProductColor
                color="Gray"
                isSelected={selectedColor === "Gray"}
                onClick={() => setSelectedColor("Gray")}
            />
          </div>

          <div className="flex justify-between items-center">
              <QuantitySelector />
                 <div className="text-right font-normal">
                    <p className="text-[#D8392B] line-through ">$35.98</p>
                    <p className=" text-[#575757]">$27.98</p>
                </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
