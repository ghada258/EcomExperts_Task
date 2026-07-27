import React, { useState } from 'react'
import Accordion from '../Accordion/Accordion'
import Camera from "../../assets/icons/camera_logo.svg";
import Plan from "../../assets/icons/plan_logo.svg";
import Sensor from "../../assets/icons/sensor_logo.svg";
import ExtraProtection from "../../assets/icons/protection_logo.svg";
import ProductCard from '../ProductCard/ProductCard';
import { products } from "../../data/products";

const BundleBuilder = ({ openStep,
    handleToggle,
    productsData,
    handleSelectCard,
    handleIncrease,
    handleDecrease,
    handleSelectVariant,}) => {

        const selectedCount = productsData.filter((product) => product.selected).length;

  return (
   <>
     <div className='flex flex-col rounded-[10px] w-full max-w-[768px] '>
        <Accordion step={1}
            title="Choose your cameras"
            icon={<img src={Camera} alt="Camera" className="w-6.5 h-6.5" />}
            isOpen={openStep === 1}
            onToggle={() => handleToggle(1)}
            selectedCount={selectedCount}
            >

                <div className='grid grid-cols-2 items-center justify-center gap-4'>
                        {productsData.map((product, index) => {
                        const isLastOdd =
                        productsData.length % 2 !== 0 && index === productsData.length - 1;

                        return (
                        <div
                            key={product.id}
                            className={isLastOdd ? "col-span-2 flex h-full justify-center" : "h-full"}
                        >
                          <ProductCard
                            product={product}
                            isSelected={product.selected}
                            onClick={() => handleSelectCard(product.id)}
                            onIncrease={() => handleIncrease(product.id)}
                            onDecrease={() => handleDecrease(product.id)}
                            onSelectVariant={(index) =>
                                handleSelectVariant(product.id, index)
                            }
                        />
                        </div>
                        );
                    })}
                </div>

       
        </Accordion>

        <Accordion
            step={2}
            title="Choose your plan"
            icon={<img src={Plan} alt="Plan" className="w-6.5 h-6.5" />}
            isOpen={openStep === 2}
            onToggle={() => handleToggle(2)}
            selectedCount={selectedCount}
        >
            <button>Next: Choose your sensors</button>
        </Accordion>

            <Accordion
                step={3}
                title="Choose your sensors"
                icon={<img src={Sensor} alt="Sensor" className="w-6.5 h-6.5" />}
                isOpen={openStep === 3}
                onToggle={() => handleToggle(3)}
               selectedCount={selectedCount}
            >
                <button>Next: Add extra protection</button>
            </Accordion>

            <Accordion
                step={4}
                title="Add extra protection"
                icon={<img src={ExtraProtection} alt="Protection" className="w-6.5 h-6.5" />}
                isOpen={openStep === 4}
                onToggle={() => handleToggle(4)}
                selectedCount={selectedCount}
            >
                <button>Finish</button>
            </Accordion>
                
     </div>
   </>
  )
}

export default BundleBuilder