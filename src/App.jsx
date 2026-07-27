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

  const handleSelectCard = (id) => {
  setProductsData((prev) =>
    prev.map((product) =>
      product.id === id
        ? {
            ...product,
            selected: !product.selected,
          }
        : product
    )
  );
};

  const handleSelectVariant = (productId, variantIndex) => {
    setProductsData((prev) =>
      prev.map((product) =>
        product.id === productId
          ? {
              ...product,
              selectedVariant: variantIndex,
            }
          : product
      )
    );
  };

const handleIncrease = (productId, variantIndex) => {
  setProductsData(prev =>
    prev.map(product => {
      if (product.id !== productId) return product;
        if (product.variants.length === 0) {
        return {
          ...product,
          quantity: (product.quantity || 0) + 1,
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
    })
  );
};

const handleDecrease = (productId, variantIndex) => {
  setProductsData(prev =>
    prev.map(product => {
      if (product.id !== productId) return product;
      if (product.variants.length === 0) {
            return {
              ...product,
              quantity: Math.max(0, (product.quantity || 0) - 1),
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
    })
  );
};
  return (
     <main className="max-w-[1200px] mx-auto my-12 flex gap-6 px-4">
       <BundleBuilder
        openStep={openStep}
        handleToggle={handleToggle}
        productsData={productsData}
        handleSelectCard={handleSelectCard}
        handleIncrease={handleIncrease}
        handleDecrease={handleDecrease}
        handleSelectVariant={handleSelectVariant}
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
