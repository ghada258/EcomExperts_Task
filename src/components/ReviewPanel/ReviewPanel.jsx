import React from "react";
import ReviewSummary from "../ReviewSummary/ReviewSummary";
import ReviewSection from "../ReviewSection/ReviewSection";

const ReviewPanel = ({
  productsData,
  handleIncrease,
  handleDecrease,
}) => {

 const camersItems = productsData.cameras.flatMap(product => {
  if (product.variants.length === 0) {
    return product.quantity > 0
      ? [{
          productId: product.id,
          variantIndex: null,
          name: product.name,
          image: product.image,
          quantity: product.quantity,
          price: product.price,
          oldPrice: product.oldPrice,
        }]
      : [];
  }

  return product.variants
    .map((variant, variantIndex) => ({
      productId: product.id,
      variantIndex,
      name: product.name,
      image: variant.image,
      color: variant.color,
      quantity: variant.quantity,
      price: product.price,
      oldPrice: product.oldPrice,
    }))
    .filter(item => item.quantity > 0);
});
  return (
    <>
      <div className="bg-[#EDF4FF] px-[15px] rounded-[10px] pt-4 w-[399px] ">
        <span className="text-xs text-[#484848] font-medium uppercase">
          review
        </span>
        <div className="my-5">
          <div className="flex flex-col gap-[5px] w-[340px]">
            <span className="text-[22px] text-[#1F1F1F] font-semibold">
              Your security system
            </span>
            <p className="text-[14px] text-[#1F1F1FBF] font-medium leading-[130%]">
              Review your personalized protection system designed to keep what
              matters most safe.
            </p>
          </div>
       {camersItems.length > 0 && (
  <>
     <hr className="my-2 border-[#CED6DE]" />
    <ReviewSection
      title="Cameras"
      reviewItems={camersItems}
      onIncrease={handleIncrease}
      onDecrease={handleDecrease}
    />
 
  </>
)}

{/* {sensorsItems.length > 0 && (
  <>
    <ReviewSection
      title="Sensors"
      reviewItems={sensorsItems}
      onIncrease={handleIncrease}
      onDecrease={handleDecrease}
    />
  </>
)} */}

          {/* <ReviewSummary /> */}
        </div>
    
      </div>
    </>
  );
};

export default ReviewPanel;
