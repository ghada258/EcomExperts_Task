import React from "react";
import shipping from "../../assets/images/shipping.svg";
import shippingBadge from "../../assets/images/shippingBadge.svg";

const ReviewSummary = ({ productsData }) => {
  const calculateTotals = () => {
    let total = 0;
    let oldTotal = 0;
    

    const sections = [
      productsData.cameras,
      productsData.sensors,
      productsData.accessories,
    ];

    sections.forEach((products) => {
      products.forEach((product) => {
        if (product.variants.length === 0) {
          total += product.price * product.quantity;
          oldTotal += product.oldPrice * product.quantity;
        } else {
          const variantsQuantity = product.variants.reduce(
            (sum, variant) => sum + variant.quantity,
            0
          );

          total += product.price * variantsQuantity;
          oldTotal += product.oldPrice * variantsQuantity;
        }
      });
    });

    

    const plan = productsData.plans.find((plan) => plan.selected);

    if (plan) {
      total += plan.price;
      oldTotal += plan.oldPrice;
    }

    const shipping = {
      oldPrice: 5.99,
      price: 0,
    };


    total += shipping.price;
    oldTotal += shipping.oldPrice;

    return {
      total,
      oldTotal,
      saving: oldTotal - total,
    };
  };

  const { total, oldTotal, saving } = calculateTotals();

  return (
    <div className="flex flex-col gap-2 justify-center">
      <hr className="my-2 border-[#CED6DE]" />

      <div className="shipping flex justify-between items-center">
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

      <div className="flex justify-between items-center">
        <img src={shippingBadge} className="w-[78px] h-[78px] " />

        <div className="flex flex-col items-center justify-center">
          <div className="bg-[#4E2FD2] py-[5px] px-2 rounded-[3px]">
            <p className="font-medium text-white text-xs">
              As low as ${(total / 12).toFixed(2)}/mo
            </p>
          </div>

          <div className="flex justify-end items-center gap-2">
            <span className="text-[#6F7882] font-medium text-lg line-through">
              ${oldTotal.toFixed(2)}
            </span>

            <span className="text-[#4E2FD2] font-bold text-2xl">
              ${total.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1 justify-center items-center">
        <span className="text-[#0AA288] font-semibold text-xs">
          Congrats! You're saving ${saving.toFixed(2)} on your security bundle!
        </span>
        <button className="text-white font-semibold w-full bg-[#4E2FD2] px-4 py-[13px] cursor-pointer rounded-sm">
          Checkout
        </button>
        <button className="text-[#484848] underline italic cursor-pointer ">
          Save my system for later
        </button>
      </div>
    </div>
  );
};

export default ReviewSummary;
