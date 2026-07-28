
import React from 'react'

const PlanCard = ({ plan, isSelected, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`bg-white rounded-[10px] p-4 border-2 cursor-pointer transition
      ${
        isSelected
          ? "border-[#4E2FD2]"
          : "border-transparent"
      }`}
    >
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-semibold">
            {plan.name}
          </h3>
        </div>

        <div className="text-right">
          <span className="block line-through text-sm">
            ${plan.oldMonthlyPrice}/mo
          </span>

          <span className="text-[#4E2FD2] font-semibold">
            ${plan.monthlyPrice}
            <span className="text-[#575757]">/mo</span>
          </span>
        </div>
      </div>
    </div>
  )
}

export default PlanCard