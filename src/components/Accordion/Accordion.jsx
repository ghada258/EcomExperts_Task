import React from 'react'
import ArrowUp from "../../assets/icons/up_arrow.svg";
import ArrowDown from "../../assets/icons/down_arrow.svg";


const Accordion = ({
  step,
  title,
  icon,
  children,
  isOpen,
  onToggle,
  selectedCount = 0,
}) => {
    
  return (
     <div className="rounded-[10px]">

      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between"
      >
        <div className="flex w-full flex-col gap-4">

          <div className='flex border-b  items-start'>
                <p className="text-xs text-[#484848] uppercase">
                Step {step} of 4
                </p>
            </div>

            <div className='flex justify-between items-center'>
             <div className="flex items-center justify-center gap-2">
              <span>{icon}</span>
              <span className="font-semibold text-[22px]">{title}</span>
            </div>

             <div className="flex items-center gap-2">

          {isOpen && (
            <span className='text-[#4E2FD2]'>{selectedCount} selected</span>
          )}

          <span>
            {isOpen ? (
            <img src={ArrowUp} alt="Collapse" className="w-3 h-3" />
            ) : (
            <img src={ArrowDown} alt="Expand" className="w-3 h-3" />
            )}
          </span>

        </div>

            </div>
            
          </div>

        

       
      </button>

      {isOpen && (
        <>
            <div className="p-6">
            {children}
            </div>
        </>
       
      )}

    </div>
  )
}

export default Accordion

