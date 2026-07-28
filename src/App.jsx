import { useState } from "react";
import BundleBuilder from "./components/BundleBuilder/BundleBuilder"
import ReviewPanel from "./components/ReviewPanel/ReviewPanel"
import { products } from "./data/products";

function App() {
  const [openStep, setOpenStep] = useState(1);
  const [productsData, setProductsData] = useState(products);

    const handleToggle = (step) => {
    setOpenStep((prev) => (prev === step ? null : step));
  };


const handleSelectVariant = (section, productId, variantIndex) => {
  setProductsData(prev => ({
    ...prev,
    [section]: prev[section].map(product =>
      product.id === productId
        ? {
            ...product,
            selectedVariant: variantIndex,
          }
        : product
    ),
  }));
};

const handleIncrease = (section, productId, variantIndex) => {
  setProductsData(prev => ({
    ...prev,
    [section]: prev[section].map(product => {
      if (product.id !== productId) return product;

      if (product.variants.length === 0) {
        return {
          ...product,
          quantity: product.quantity + 1,
        };
      }

      return {
        ...product,
        variants: product.variants.map((variant, index) =>
          index === variantIndex
            ? {
                ...variant,
                quantity: variant.quantity + 1,
              }
            : variant
        ),
      };
    }),
  }));
};

const handleDecrease = (section, productId, variantIndex) => {
  setProductsData(prev => ({
    ...prev,
    [section]: prev[section].map(product => {
      if (product.id !== productId) return product;

      if (product.variants.length === 0) {
        return {
          ...product,
          quantity: Math.max(0, product.quantity - 1),
        };
      }

      return {
        ...product,
        variants: product.variants.map((variant, index) =>
          index === variantIndex
            ? {
                ...variant,
                quantity: Math.max(0, variant.quantity - 1),
              }
            : variant
        ),
      };
    }),
  }));
};

const handleSelectPlan = (planId) => {
  setProductsData((prev) => ({
    ...prev,
    plans: prev.plans.map((plan) => ({
      ...plan,
      selected:
        plan.id === planId ? !plan.selected : false,
    })),
  }));
};


  return (
     <main className=" mx-10 my-12 grid grid-cols-1 lg:grid-cols-3 lg:mx-30 gap-8 items-start">
        <div className="lg:col-span-2">
        <BundleBuilder
          openStep={openStep}
          handleToggle={handleToggle}
          productsData={productsData}
          handleIncrease={handleIncrease}
          handleDecrease={handleDecrease}
          handleSelectVariant={handleSelectVariant}
          handleSelectPlan={handleSelectPlan} 
        />
      </div>

  <div className="lg:col-span-1">
      <ReviewPanel
        productsData={productsData}
        handleIncrease={handleIncrease}
        handleDecrease={handleDecrease}
      />
      </div>
    </main>
  )
}

export default App
