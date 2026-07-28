import React, { useState } from "react";
import Accordion from "../Accordion/Accordion";
import Camera from "../../assets/icons/camera_logo.svg";
import Plan from "../../assets/icons/plan_logo.svg";
import Sensor from "../../assets/icons/sensor_logo.svg";
import ExtraProtection from "../../assets/icons/protection_logo.svg";
import ProductCard from "../ProductCard/ProductCard";
import { products } from "../../data/products";
import ProductList from "../ProductList/ProductList";
import PlanCard from "../PlanCard/PlanCard";

const BundleBuilder = ({
  openStep,
  handleToggle,
  productsData,
  handleIncrease,
  handleDecrease,
  handleSelectVariant,
  handleSelectPlan
}) => {
  const selectedCount = productsData.cameras.filter((product) => {
    if (product.variants.length > 0) {
      return product.variants.some((v) => v.quantity > 0);
    }

    return product.quantity > 0;
  }).length;

  return (
    <>
      <div className="flex flex-col rounded-[10px] w-full max-w-[768px] ">
        <Accordion
          step={1}
          title="Choose your cameras"
          icon={<img src={Camera} alt="Camera" className="w-6.5 h-6.5" />}
          isOpen={openStep === 1}
          onToggle={() => handleToggle(1)}
          selectedCount={selectedCount}
          buttonText="Next: Choose your plan"
          onButtonClick={() => handleToggle(2)}
        >
          <ProductList
            products={productsData.cameras}
            section="cameras"
            handleIncrease={handleIncrease}
            handleDecrease={handleDecrease}
            handleSelectVariant={handleSelectVariant}
          />
        </Accordion>

        <Accordion
          step={2}
          title="Choose your plan"
          icon={<img src={Plan} alt="Plan" className="w-6.5 h-6.5" />}
          isOpen={openStep === 2}
          onToggle={() => handleToggle(2)}
          selectedCount={selectedCount}
          buttonText="Next: Choose your sensor"
          onButtonClick={() => handleToggle(3)}
        >
          {productsData.plans.map((plan) => (
           
            <PlanCard
              key={plan.id}
              plan={plan}
              isSelected={plan.selected}
              onSelect={() => handleSelectPlan(plan.id)}
               className="p-4 bg-white mx-auto w-[360px] "
            />
         
          ))}
        </Accordion>

        <Accordion
          step={3}
          title="Choose your sensors"
          icon={<img src={Sensor} alt="Sensor" className="w-6.5 h-6.5" />}
          isOpen={openStep === 3}
          onToggle={() => handleToggle(3)}
          selectedCount={selectedCount}
          buttonText="Next: Choose your extra protection"
          onButtonClick={() => handleToggle(4)}
        >
          <ProductList
            products={productsData.sensors}
            section="sensors"
            handleIncrease={handleIncrease}
            handleDecrease={handleDecrease}
            handleSelectVariant={handleSelectVariant}
          />
        </Accordion>

        <Accordion
          step={4}
          title="Add extra protection"
          icon={
            <img
              src={ExtraProtection}
              alt="Protection"
              className="w-6.5 h-6.5"
            />
          }
          isOpen={openStep === 4}
          onToggle={() => handleToggle(4)}
          selectedCount={selectedCount}
          buttonText="Review your bundle"
          onButtonClick={() => handleToggle(2)}
        >
          <ProductList
            products={productsData.accessories}
            section="accessories"
            handleIncrease={handleIncrease}
            handleDecrease={handleDecrease}
            handleSelectVariant={handleSelectVariant}
          />
        </Accordion>
      </div>
    </>
  );
};

export default BundleBuilder;
