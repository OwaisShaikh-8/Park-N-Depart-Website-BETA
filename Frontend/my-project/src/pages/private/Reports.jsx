import React, { useState } from "react";

const Reports = () => {
  const [activeReport, setActiveReport] = useState("reservation");

  return (
    <div>
      <h2 className="md:text-[30px] text-[20px] leading-[100%] text-black">
        Reports
      </h2>

      {/* Tabs */}
      <div className="flex gap-[20px] mt-4 lg:ms-[20px] ms-0">
        <span
          onClick={() => setActiveReport("reservation")}
          className={`px-[10px] py-[12px] cursor-pointer text-[16px] font-bold uppercase
            ${
              activeReport === "reservation"
                ? "border-b-2 border-[#F38030] text-[#F38030]"
                : "text-gray-400"
            }`}
        >
          Reservation status report
        </span>

        <span
          onClick={() => setActiveReport("revenue")}
          className={`px-[10px] py-[12px] cursor-pointer text-[16px] font-bold uppercase
            ${
              activeReport === "revenue"
                ? "border-b-2 border-[#F38030] text-[#F38030]"
                : "text-gray-400"
            }`}
        >
          Revenue reports
        </span>
      </div>

      {/* Content */}
      <div className="bg-white p-5 rounded-[20px]">
        <div className="flex justify-between items-center flex-col lg:flex-row ">
          <h2 className="uppercase text-[20px] leading-[100%] tracking-[0%]">
            {activeReport === "reservation"
              ? "Reservation status report"
              : "Revenue reports"}
          </h2>

          <span className="flex gap-[10px] flex-col lg:flex-row">
            <span className="flex items-center bg-[#F2F2F2] p-[10px] rounded-[10px] gap-[5px]">
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.875 11.875H3.125V5H11.875M10 0.625V1.875H5V0.625H3.75V1.875H3.125C2.43125 1.875 1.875 2.43125 1.875 3.125V11.875C1.875 12.2065 2.0067 12.5245 2.24112 12.7589C2.47554 12.9933 2.79348 13.125 3.125 13.125H11.875C12.2065 13.125 12.5245 12.9933 12.7589 12.7589C12.9933 12.5245 13.125 12.2065 13.125 11.875V3.125C13.125 2.79348 12.9933 2.47554 12.7589 2.24112C12.5245 2.0067 12.2065 1.875 11.875 1.875H11.25V0.625M10.625 7.5H7.5V10.625H10.625V7.5Z"
                  fill="#F38030"
                />
              </svg>
              <p className="flex gap-[10px] items-center">
                01 April 2024 <hr className="w-[30px]" />
                30 April 2024
              </p>
            </span>
            <span className="flex gap-[20px]">
              <button className="p-[10px] rounded-[10px] text-white bg-[#1C1C1C]">
                Generate Report
              </button>
              <div className="w-[1px] h-15 bg-[#E3E3E3]"></div>
              <span className="flex rounded-[10px] border-[1px] border-[#F0F0F0] items-center p-[10px] bg-[#F0F0F0]">
                <input
                  type="text"
                  className="border-none outline-none bg-transparent"
                />
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M6.90906 2C5.93814 2 4.98903 2.28791 4.18174 2.82733C3.37444 3.36674 2.74524 4.13343 2.37368 5.03045C2.00213 5.92746 1.90491 6.91451 2.09433 7.86677C2.28375 8.81904 2.75129 9.69375 3.43783 10.3803C4.12438 11.0668 4.99909 11.5344 5.95135 11.7238C6.90362 11.9132 7.89067 11.816 8.78768 11.4444C9.6847 11.0729 10.4514 10.4437 10.9908 9.63639C11.5302 8.8291 11.8181 7.87998 11.8181 6.90906C11.818 5.60712 11.3008 4.35853 10.3802 3.43792C9.45959 2.51731 8.211 2.00008 6.90906 2Z"
                    stroke="#7A7A7A"
                    stroke-miterlimit="10"
                  />
                  <path
                    d="M10.5703 10.5723L13.9987 14.0007"
                    stroke="#7A7A7A"
                    stroke-miterlimit="10"
                    stroke-linecap="round"
                  />
                </svg>
              </span>
            </span>
          </span>
        </div>
        {activeReport === "reservation" && <div></div>}

        {activeReport === "revenue" && 
        
        <ul className="overflow-x-scroll">

        
            <div className="border px-[20px] py-[14px] flex justify-between border-[#E7E7E7] rounded-[14px] mt-[20px] ">
            
            <div className="text-center flex flex-col gap-1">
                <p className="py-[4px] px-[8px] bg-[#F380301A] rounded-[20px]  text-[#F38030] ">Date</p>
                <p className="font-[700] text-[16px] leading-[100%] tracking-[0%] uppercase">04/30/2024</p>
            </div>
            <div className="flex gap-[50px]">
              <span  className="text-center flex flex-col gap-1">
                <p className="py-[4px] px-[8px] bg-[#F380301A] rounded-[20px]  text-[#F38030] ">Revenue</p>
                <p className="font-[700] text-[16px] leading-[100%] tracking-[0%] uppercase ">$1,475</p>
              </span>
              <span className="text-center flex flex-col gap-1">
                <p className="py-[4px] px-[8px] bg-[#F380301A] rounded-[20px]  text-[#F38030] ">Revenue</p>
                <p className="font-[700] text-[16px] leading-[100%] tracking-[0%] uppercase">$1,475</p>
              </span>
              <span className="text-center flex flex-col gap-1">
                <p className="py-[4px] px-[8px] bg-[#F380301A] rounded-[20px]  text-[#F38030] ">Revenue</p>
                <p className="font-[700] text-[16px] leading-[100%] tracking-[0%] uppercase">$1,475</p>
              </span>
            </div>
            <div className="text-center flex flex-col gap-1">
                <p className="py-[4px] px-[8px] bg-[#F380301A] rounded-[20px]  text-[#F38030] ">Bookings</p>
                <p className="font-[700] text-[16px] leading-[100%] tracking-[0%] uppercase">04/30/2024</p>
            </div>
            </div>
            </ul>
            
        }

      </div>

    </div>
  );
};

export default Reports;
