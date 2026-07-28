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
     <main className="max-w-[1200px] mx-auto items-start my-12 flex gap-6 px-4">
       <BundleBuilder
        openStep={openStep}
        handleToggle={handleToggle}
        productsData={productsData}
        handleIncrease={handleIncrease}
        handleDecrease={handleDecrease}
        handleSelectVariant={handleSelectVariant}
        handleSelectPlan={handleSelectPlan} 
      />

      <ReviewPanel
        productsData={productsData}
        handleIncrease={handleIncrease}
        handleDecrease={handleDecrease}
      />
    </main>
  )
}

export default App
