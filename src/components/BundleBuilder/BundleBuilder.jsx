import React, { useState } from 'react'
import Accordion from '../Accordion/Accordion'
import Camera from "../../assets/icons/camera_logo.svg";
import Plan from "../../assets/icons/plan_logo.svg";
import Sensor from "../../assets/icons/sensor_logo.svg";
import ExtraProtection from "../../assets/icons/protection_logo.svg";
import ProductCard from '../ProductCard/ProductCard';
import { products } from "../../data/products";

const BundleBuilder = () => {
    const [openStep, setOpenStep] = useState(1);
    const handleToggle = (step) => {
        if (openStep === step) {
            setOpenStep(null); 
        } else {
            setOpenStep(step); 
        }
     };

       
     const [selectedCards, setSelectedCards] = useState([]);
     const [productsData, setProductsData] = useState(products);

     const handleSelectCard = (id) => {
    setSelectedCards((prev) =>
        prev.includes(id)
        ? prev.filter((item) => item !== id) 
        : [...prev, id]
    );
    };

  return (
   <>
     <div className='flex flex-col rounded-[10px]  w-[768px]'>
        <Accordion step={1}
            title="Choose your cameras"
            icon={<img src={Camera} alt="Camera" className="w-6.5 h-6.5" />}
            isOpen={openStep === 1}
            onToggle={() => handleToggle(1)}
            selectedCount={2}
            >

                <div className='grid grid-cols-2 items-center justify-center gap-4'>
                        {products.map((product, index) => {
                        const isLastOdd =
                        products.length % 2 !== 0 && index === products.length - 1;

                        return (
                        <div
                            key={product.id}
                            className={isLastOdd ? "col-span-2 flex justify-center" : ""}
                        >
                            <ProductCard
                                product={product}
                                isSelected={selectedCards.includes(product.id)}
                                onClick={() => handleSelectCard(product.id)}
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
            selectedCount={1}
        >
            <button>Next: Choose your sensors</button>
        </Accordion>

            <Accordion
                step={3}
                title="Choose your sensors"
                icon={<img src={Sensor} alt="Sensor" className="w-6.5 h-6.5" />}
                isOpen={openStep === 3}
                onToggle={() => handleToggle(3)}
                selectedCount={3}
            >
                <button>Next: Add extra protection</button>
            </Accordion>

            <Accordion
                step={4}
                title="Add extra protection"
                icon={<img src={ExtraProtection} alt="Protection" className="w-6.5 h-6.5" />}
                isOpen={openStep === 4}
                onToggle={() => handleToggle(4)}
                selectedCount={0}
            >
                <button>Finish</button>
            </Accordion>
                
     </div>
   </>
  )
}

export default BundleBuilder