import React from "react";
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
  buttonText,
  onButtonClick,
}) => {
  return (
    <div
      className={`${
        isOpen ? "bg-[#EDF4FF] rounded-[10px] mt-1" : "bg-white "
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between cursor-pointer"
      >
        <div
          className={`flex w-full flex-col ${
            isOpen ? "border-0" : " border-b border-[#1F1F1F] "
          }`}
        >
          <div className="flex border-b pt-4 pb-[5px] items-start">
            <p className="text-xs text-[#484848] font-medium px-[15px] uppercase">
              Step {step} of 4
            </p>
          </div>

          <div className="flex justify-between px-[15px] py-5 items-center">
            <div className="flex items-center justify-center gap-2">
              <span>{icon}</span>
              <span className="font-semibold text-[22px] text-[#0B0D10] ">
                {title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {isOpen && (
                <span className="hidden md:block text-[#4E2FD2] font-medium">
                  {selectedCount} selected
                </span>
              )}
               <span className="block md:hidden text-[#4E2FD2] font-medium">
                  {selectedCount} selected
                </span>

              <span>
                {isOpen ? (
                  <img src={ArrowUp} alt="Collapse" className="w-3 h-3" />
                ) : (
                  <img src={ArrowDown} alt="Expand" className="w-3 h-3 " />
                )}
              </span>
            </div>
          </div>
        </div>
      </button>

      {isOpen && (
        <>
          <div className="px-4">{children}</div>

          {buttonText && (
            <div className="px-4 py-[15px] flex justify-center">
              <button
                onClick={onButtonClick}
                className=" py-[5px] cursor-pointer px-6 rounded-[7px] border border-[#4E2FD2]  text-[#4E2FD2] font-semibold"
              >
                {buttonText}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Accordion;
