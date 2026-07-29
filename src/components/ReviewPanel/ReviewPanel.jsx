import React from "react";
import ReviewSummary from "../ReviewSummary/ReviewSummary";
import ReviewSection from "../ReviewSection/ReviewSection";
import PlanCard from "../PlanCard/PlanCard";
import shipping from "../../assets/images/shipping.svg";


const ReviewPanel = ({ productsData, handleIncrease, handleDecrease }) => {
  const getReviewItems = (products) => {
    return products.flatMap((product) => {
      if (product.variants.length === 0) {
        return product.quantity > 0
          ? [
              {
                productId: product.id,
                variantIndex: null,
                name: product.name,
                image: product.image,
                quantity: product.quantity,
                price: product.price,
                oldPrice: product.oldPrice,
              },
            ]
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
        .filter((item) => item.quantity > 0);
    });
  };

  const camersItems = getReviewItems(productsData.cameras);
  const sensorsItems = getReviewItems(productsData.sensors);
  const accessoriesItems = getReviewItems(productsData.accessories);
  const selectedPlan = productsData.plans.find(
  plan => plan.selected
);
  return (
    <>
      <div className="bg-[#EDF4FF] p-4 md:p-8 gap-0 md:gap-[52px] lg:gap-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 md:rounded-[10px] lg:p-4 ">

      <div>
        <span className=" md:hidden lg:block text-xs text-[#484848] font-medium uppercase">
          review
        </span>
       
          <div className="flex pt-5 md:pt-0 flex-col lg:pt-5 gap-[5px] w-[340px]">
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
                onIncrease={(productId, variantIndex) =>
                  handleIncrease("cameras", productId, variantIndex)
                }
                onDecrease={(productId, variantIndex) =>
                  handleDecrease("cameras", productId, variantIndex)
                }
              />
            </>
          )}

          {sensorsItems.length > 0 && (
            <>
              <hr className="my-2 border-[#CED6DE]" />
               <ReviewSection
                title="Sensors"
                reviewItems={sensorsItems}
                onIncrease={(productId, variantIndex) =>
                  handleIncrease("sensors", productId, variantIndex)
                }
                onDecrease={(productId, variantIndex) =>
                  handleDecrease("sensors", productId, variantIndex)
                }
              />
            </>
          )}
            {accessoriesItems.length > 0 && (
            <>
              <hr className="my-2 border-[#CED6DE]" />
               <ReviewSection
                title="Accessories"
                reviewItems={accessoriesItems}
                onIncrease={(productId, variantIndex) =>
                  handleIncrease("accessories", productId, variantIndex)
                }
                onDecrease={(productId, variantIndex) =>
                  handleDecrease("accessories", productId, variantIndex)
                }
              />
            </>
          )}
        {selectedPlan && (
        <>
          <hr className="my-2 border-[#CED6DE]" />

          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase font-medium text-[#6F7882]">
              Plan
            </span>

            <PlanCard plan={selectedPlan}  className="p-0 border-0 cursor-default"/>
          </div>
        </>
      )}


         <hr className="my-2 border-[#CED6DE]" />

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <img
                src={shipping}
                className="w-[41px] h-[41px] p-1 bg-white rounded-[5px] object-contain"
              />
              <span className="font-[#0B0D10] font-medium text-sm">
                Fast Shipping
              </span>
            </div>

            <div className="text-right">
              <p className="line-through text-[#6F7882] font-medium">$5.99</p>

              <p className="text-[#4E2FD2] font-semibold">FREE</p>
            </div>
          </div>
        </div>

        <div>
            <ReviewSummary productsData={productsData}/>
        </div>

       
      </div>
    </>
  );
};

export default ReviewPanel;
