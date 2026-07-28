
import React from 'react'

const PlanCard = ({ plan, isSelected, onSelect , className = "" }) => {
  return (
    <div
      onClick={onSelect}
      className={`rounded-[10px] ${className} border-2 cursor-pointer transition
      ${
        isSelected
          ? "border-[#4E2FD2]"
          : "border-transparent"
      }`}
    >
      <div className="flex justify-between items-center">
        <div className='flex items-center gap-1'>
          <img src={plan.logo} alt={plan.name} className="w-5 h-6" />
          <h3 className="font-bold">
            <span className="text-black">
              {plan.name.split(" ")[0]}
            </span>{" "}
            <span className="text-[#4E2FD2]">
              {plan.name.split(" ").slice(1).join(" ")}
            </span>
          </h3>
        </div>

        <div className="text-right">
          <span className="block line-through text-[#6F7882] font-medium text-[14px]">
            ${plan.oldPrice}/mo
          </span>

          <span className="text-[#4E2FD2] text-[14px] font-semibold">
            ${plan.price}/mo
            
          </span>
        </div>
      </div>
    </div>
  )
}

export default PlanCard