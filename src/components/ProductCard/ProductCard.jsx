import React, { useState } from "react";
import Cam from "../../assets/images/cam.svg";
import ProductColor from "../ProductColor/ProductColor";
import QuantitySelector from "../QuantitySelector/QuantitySelector";

const ProductCard = ({
     product,
    isSelected,
    onClick,
    onIncrease,
    onDecrease,
    onSelectVariant, }) => {

 const currentVariant = product.variants?.[product.selectedVariant] ?? { quantity: 0 };
  return (
    <>
      <div
        onClick={onClick}
        className={`bg-white flex gap-5 rounded-[10px] p-2  items-center border-2 cursor-pointer h-full ${
          isSelected ? "border-[#4E2FD2B2]" : "border-transparent"
        }`}
      >
       <div className="flex flex-col h-full ">
        {product.badge && (
          <div className="font-semibold text-white px-1.5 py-0.5 text-xs bg-[#4E2FD2] rounded-[10px] self-start">
            {product.badge}
          </div>
        )}

        <div className="flex-1 w-full flex justify-center items-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-25 h-25 object-contain"
          />
        </div>
      </div>
        <div className="flex flex-col max-w-[205px] gap-2.5">
          {/* <div className="flex flex-col gap-2">
            <span className="font-semibold text-[#1F1F1F]">{product.name}</span>
            <span className="font-medium text-xs  text-[#1F1F1FBF]">
              {product.description} 
              <a href="#" className="text-[#0000EE] underline font-semibold">
                 Learn More
              </a>
            </span>
             
          </div> */}

          <div className="flex flex-col gap-1">
          <span className="font-semibold text-[#1F1F1F]">{product.name}</span>
            
          <p className="text-xs font-medium text-[#1F1F1FBF] leading-[130%]">
            {product.description}{" "}
            <a
              href="#"
              className="text-[#0000EE] font-semibold underline"
            >
              Learn More
            </a>
          </p>
        
        </div>

          <div className="flex items-center gap-1.5">
            {product.variants?.length > 0 &&
               product.variants.map((variant, index) => (
             <ProductColor
              key={variant.color}
              image={variant.image}
              color={variant.color}
              isSelected={product.selectedVariant === index}
              onClick={() => onSelectVariant(index)}
            />
          ))
              }
          </div>

          <div className="flex justify-between items-center">
            <QuantitySelector
            count={currentVariant.quantity}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
        />
           <div className="flex flex-col items-end font-normal">
              {product.oldPrice && (
                <span className="line-through text-[#D8392B]">
                  ${product.oldPrice}
                </span>
              )}

              <span className="text-[#575757]">
                ${product.price}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductCard;
