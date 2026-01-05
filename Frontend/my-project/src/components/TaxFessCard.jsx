import React from "react";
import { useState } from "react";
const TaxFessCard = () => {
  const [active, setactive] = useState(false);

  return (
    <div className="px-[20px] py-[10px] bg-[#F3F3F3] flex  justify-between rounded-[10px]">
      <div>
        <p className="whitespace-nowrap">Parking Lot Charges</p>
        <p className="font-[700] text-[24px] leading-[100%] tracking-[0%]">$21.95</p>
      </div>
      <div className="flex items-center gap-[20px] w-full justify-end ">
        <div
          onClick={() => setactive((prev) => !prev)}
          className={` cursor-pointer h-[17px] w-[29px] bg-[#F38030] rounded-[50px] py-[2px] px-[3px] flex ${
            active ? "justify-end" : "justify-start"
          }`}
        >
          <div className="h-[13px] w-[13px] bg-white rounded-full"></div>
        </div>
        <span className="h-[22px] w-[22px] rounded-[3px] bg-[#FFFFFF] flex items-center justify-center">
          <svg
            width="10"
            height="10"
            viewBox="0 0 10 10"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 10V7.63889L7.33333 0.319444C7.44444 0.217593 7.56722 0.138889 7.70166 0.0833334C7.83611 0.0277778 7.97722 0 8.125 0C8.27314 0 8.41666 0.0277778 8.55555 0.0833334C8.69444 0.138889 8.81481 0.222222 8.91666 0.333333L9.68055 1.11111C9.79166 1.21296 9.87277 1.33333 9.92389 1.47222C9.975 1.61111 10.0004 1.75 10 1.88889C10 2.03704 9.97463 2.17833 9.92389 2.31278C9.87315 2.44722 9.79203 2.56981 9.68055 2.68056L2.36111 10H0ZM8.11111 2.66667L8.88889 1.88889L8.11111 1.11111L7.33333 1.88889L8.11111 2.66667Z"
              fill="#F38030"
            />
          </svg>
        </span>
        <span>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7 21C6.45 21 5.97933 20.8043 5.588 20.413C5.19667 20.0217 5.00067 19.5507 5 19V6H4V4H9V3H15V4H20V6H19V19C19 19.55 18.8043 20.021 18.413 20.413C18.0217 20.805 17.5507 21.0007 17 21H7ZM9 17H11V8H9V17ZM13 17H15V8H13V17Z"
              fill="#797979"
            />
          </svg>
        </span>
      </div>
    </div>
  );
};

export default TaxFessCard;
