import React, { useState } from "react";
import Cam from "../../assets/images/cam.svg";
import ProductColor from "../ProductColor/ProductColor";
import QuantitySelector from "../QuantitySelector/QuantitySelector";

const ProductCard = ({ product, isSelected, onClick }) => {
      const [selectedVariant, setSelectedVariant] = useState(0);
      const currentVariant = product.variants?.[selectedVariant];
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
            {product.badge && (
                      <div className=" font-semibold text-white px-1.5 py-0.5 text-xs bg-[#4E2FD2] rounded-[10px] flex justify-center items-center">
                {product.badge}
            </div>
            )}
         
          <div>
            <img src={product.image} alt="Collapse" className="w-[101px] h-[137px] " />
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col gap-2">
            <span className="font-semibold text-[#1F1F1F]">{product.name}</span>
            <span className="font-semibold text-xs text-[#1F1F1FBF]">
              {product.description}
              <a href="#" className="text-[#0000EE] underline font-semibold">
                Learn More
              </a>{" "}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
              {product.variants?.length > 0 &&
               product.variants.map((variant, index) => (
                <ProductColor
                    key={variant.color}
                    color={variant.color}
                    isSelected={selectedVariant === index}
                    onClick={() => setSelectedVariant(index)}
                />
            ))
               
            }
          </div>

          <div className="flex justify-between items-center">
              <QuantitySelector
                    count={currentVariant.quantity}
                    onIncrease={increaseQuantity}
                    onDecrease={decreaseQuantity}
                />
                 <div className="text-right font-normal">
                    {product.oldPrice && (
                        <p className="line-through text-[#D8392B] ">
                            ${product.oldPrice}
                        </p>
                    )}
                    <p className=" text-[#575757]">${product.price}</p>
                </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
