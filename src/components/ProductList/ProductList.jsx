import React from "react";
import ProductCard from "../ProductCard/ProductCard";

const ProductList = ({
  products,
  section,
  handleIncrease,
  handleDecrease,
  handleSelectVariant,
}) => {
  return (
    <div className="grid grid-cols-5 lg:grid-cols-2 items-center justify-center gap-2 lg:gap-4 ">
      {products.map((product, index) => {
        const isLastOdd =
          products.length % 2 !== 0 && index === products.length - 1;

        const isSelected =
          product.variants.length > 0
            ? product.variants.some((v) => v.quantity > 0)
            : product.quantity > 0;

        return (
          <div
            key={product.id}
            className={
              isLastOdd
                ? "col-span-2 flex h-full justify-center"
                : "h-full"
            }
          >
            <ProductCard
              product={product}
              isSelected={isSelected}
              onIncrease={() =>
                handleIncrease(section, product.id, product.selectedVariant)
              }
              onDecrease={() =>
                handleDecrease(section, product.id, product.selectedVariant)
              }
              onSelectVariant={(index) =>
                handleSelectVariant(section, product.id, index)
              }
            />
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;