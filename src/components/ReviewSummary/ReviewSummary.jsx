import React, { useState } from "react";
import shippingBadge from "../../assets/images/shippingBadge.svg";
import CheckoutModal from "../CheckoutModal/CheckoutModal";

const ReviewSummary = ({ productsData, isOpen, onClose }) => {
  const [modalData, setModalData] = useState({
    isOpen: false,
    title: "",
    message: "",
  });

  const handleCheckout = () => {
    setModalData({
      isOpen: true,
      title: "Checkout",
      message:
        "Your selection has been completed successfully!\nThank you very much for choosing us.",
    });
  };
  const handleSaveSystem = () => {
    localStorage.setItem("bundle-builder-system", JSON.stringify(productsData));

    setModalData({
      isOpen: true,
      title: "System Saved",
      message:
        "Your security system has been saved successfully.\nYou can come back anytime and continue where you left off.",
    });
  };
  const calculateTotals = () => {
    let total = 0;
    let oldTotal = 0;

    const sections = [
      productsData.cameras,
      productsData.sensors,
      productsData.accessories,
    ];

    sections.forEach((products) => {
      products?.forEach((product) => {
        const quantity =
          product.variants && product.variants.length > 0
            ? product.variants.reduce((sum, v) => sum + v.quantity, 0)
            : product.quantity || 0;

        total += product.price * quantity;

        const effectiveOldPrice = product.oldPrice ?? product.price;
        oldTotal += effectiveOldPrice * quantity;
      });
    });

    const plan = productsData.plans?.find((p) => p.selected);
    if (plan) {
      total += plan.price;
      oldTotal += plan.oldPrice ?? plan.price;
    }

    const shipping = {
      oldPrice: 5.99,
      price: 0,
    };

    total += shipping.price;
    // oldTotal += shipping.oldPrice;

    return {
      total,
      oldTotal,
      saving: oldTotal - total,
    };
  };

  const { total, oldTotal, saving } = calculateTotals();

  return (
    <div className="flex flex-col gap-2 justify-center">
      <div className="flex flex-row gap-0 md:flex-col md:gap-4 lg:flex-row lg:gap-0 justify-between items-center">
        <div className="flex items-center">
          <img
            src={shippingBadge}
            className="w-[131px] h-[131px] lg:w-[78px] lg:h-[78px]  "
          />
          <div className="hidden md:block pl-4 lg:hidden ">
            <span className="text-[#1F1F1F] font-semibold text-sm">
              30-day hassle-free returns
            </span>
            <p className="text-[#1F1F1F] font-normal text-sm pt-2">
              If you're not totally in love with the product, we will refund you
              100%.
            </p>
          </div>
        </div>

        <div className="flex flex-col items-end md:flex-row w-full lg:flex-col md:items-center justify-between lg:items-end">
          <div className="bg-[#4E2FD2] py-[5px] px-2 rounded-[3px]">
            <p className="font-medium text-white text-xs">
              As low as $19.19/mo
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

        <button
          onClick={handleCheckout}
          className="text-white font-semibold w-full bg-[#4E2FD2] px-4 py-[13px] cursor-pointer rounded-sm"
        >
          Checkout
        </button>

        <button
          onClick={handleSaveSystem}
          className="text-[#484848] underline italic cursor-pointer pb-2"
        >
          Save my system for later
        </button>
        <CheckoutModal
          isOpen={modalData.isOpen}
          title={modalData.title}
          message={modalData.message}
          onClose={() =>
            setModalData({
              isOpen: false,
              title: "",
              message: "",
            })
          }
        />
      </div>
    </div>
  );
};

export default ReviewSummary;
