import React, { useState } from "react";
import { useSelector } from "react-redux";
import dayjs from "dayjs";

import outvalicon from "../../assets/icons/outdoor-valet-icon.png";
import outselfparkicon from "../../assets/icons/outdoor-selfpark-icon.png";
import ctatickicon from "../../assets/icons/next-tick-icon.png"

import { setParkingOption } from "../../redux/slice/bookingSlice.js";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const Book = () => {
  const [selectedOption, setSelectedOption] = useState("valet");
  
  // Replace with actual Redux selector
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { checkInTime, checkOutTime } = useSelector(
    (state) => state.booking
  );

  
  const formattedCheckIn = checkInTime ? dayjs(checkInTime).format("MMM DD, YYYY - hh:mm A") : "-";
  const formattedCheckOut = checkOutTime ? dayjs(checkOutTime).format("MMM DD, YYYY - hh:mm A") : "-";

  const handleOptionChange = (option) => {
    setSelectedOption(option);
  };

const handleNext = () => {
  dispatch(
    setParkingOption({
      option: "outdoorValet",
      value: selectedOption === "valet",
    })
  );

  dispatch(
    setParkingOption({
      option: "outdoorSelfPark",
      value: selectedOption === "selfpark",
    })
  );
  
  navigate('/payment')
};

  

  return (
    <div className="pt-[168px] pb-[203px] bg-[#F0F0F0]">
      <div className="container flex gap-[31px] flex-col md:flex-row">
        <div className="left md:max-w-[821px] max-w-[100%] w-full rounded-[10px] p-[30px] bg-[#1C1C1C] md:order-1 order-2">
          <h2 className="font-bold text-[30px] leading-[100%] tracking-[0%] uppercase text-white text-center">
            SELECT A QUOTE
          </h2>
          <div className="font-normal w-full rounded-[6px] not-italic text-[12px] leading-[12px] tracking-[0em] text-center py-[10px] px-[20px] bg-[#E78A56] mt-[20px] text-white">
            LaGuardia Airport - (LGA)
          </div>

          {/* Outdoor Valet Option */}
          <label 
            htmlFor="valet"
            className={`pt-[20px] rounded-[10px] mt-[20px] py-[14px] px-[20px] border border-[#656565] flex items-center cursor-pointer transition-colors ${
              selectedOption === "valet" ? "bg-[#F38030]" : "bg-[#313131]"
            }`}
          >
            <input
              type="radio"
              id="valet"
              name="parkingOption"
              value="valet"
              checked={selectedOption === "valet"}
              onChange={() => handleOptionChange("valet")}
              className="sr-only"
            />
            <span className="px-[20px]">
              <img src={outvalicon} alt="" className="h-[52px] w-[42px]" />
            </span>
            <div className="flex justify-between w-full items-center">
              <p className="font-normal text-[18px] leading-[100%] tracking-[0%] uppercase text-white">
                outdoor valet
              </p>
              <span className="flex flex-col gap-[10px]">
                <h4 className="font-medium not-italic text-[26px] leading-[26px] tracking-[0em] text-white">
                  $12.95
                </h4>
                <p className="font-normal text-[16px] leading-[100%] tracking-[0%] uppercase text-white">
                  $29.95 <span className="text-[12px]">Orig.</span>
                </p>
              </span>
            </div>
            <span className="border border-white rounded-full p-1 h-fit">
              <span 
                className={`h-[12px] w-[12px] rounded-full block transition-colors ${
                  selectedOption === "valet" ? "bg-white" : "bg-transparent"
                }`}
              ></span>
            </span>
          </label>

          {/* Outdoor Self Park Option */}
          <label 
            htmlFor="selfpark"
            className={`pt-[20px] rounded-[10px] mt-[20px] py-[14px] px-[20px] border border-[#656565] flex items-center cursor-pointer transition-colors ${
              selectedOption === "selfpark" ? "bg-[#F38030]" : "bg-[#313131]"
            }`}
          >
            <input
              type="radio"
              id="selfpark"
              name="parkingOption"
              value="selfpark"
              checked={selectedOption === "selfpark"}
              onChange={() => handleOptionChange("selfpark")}
              className="sr-only"
            />
            <span className="px-[20px]">
              <img
                src={outselfparkicon}
                alt=""
                className="h-[41px] w-[70px]"
              />
            </span>
            <div className="flex justify-between w-full items-center">
              <p className="font-normal text-[18px] leading-[100%] tracking-[0%] uppercase text-white">
                outdoor self park
              </p>
              <span className="flex flex-col gap-[10px]">
                <h4 className="font-medium not-italic text-[26px] leading-[26px] tracking-[0em] text-white">
                  $12.95
                </h4>
                <p className="font-normal text-[16px] leading-[100%] tracking-[0%] uppercase text-white">
                  $29.95 <span className="text-[12px]">Orig.</span>
                </p>
              </span>
            </div>
            <span className="border border-white rounded-full p-1 h-fit">
              <span 
                className={`h-[12px] w-[12px] rounded-full block transition-colors ${
                  selectedOption === "selfpark" ? "bg-white" : "bg-transparent"
                }`}
              ></span>
            </span>
          </label>
        </div>

        <div className="right md:max-w-[255px] max-w-[100%] bg-[#FFFFFF] max-h-[303px] p-[15px] w-full rounded-[10px] md:order-2 order-1">
          <h4 className="font-normal text-[16px] leading-[100%] tracking-[0%] text-center text-[#3C3A3F]">
            Reservation Details
          </h4>
          <hr className="my-[15px] bg-[#D6D6D6]" />
          <span className="block w-full p-[10px] bg-[#F0F0F0] rounded-[10px] flex flex-col gap-[6px]">
            <p className="font-normal text-[12px] leading-[100%] tracking-[0%] text-[#626262]">
              Check in
            </p>
            <p>{formattedCheckIn}</p>
          </span>
          <span className="block w-full p-[10px] bg-[#F0F0F0] rounded-[10px] flex flex-col gap-[6px] my-[15px]">
            <p className="font-normal text-[12px] leading-[100%] tracking-[0%] text-[#626262]">
              Check out
            </p>
            <p>{formattedCheckOut}</p>
          </span>
          <hr />
          <button className="hidden px-[10px] py-[14px] rounded-[10px] bg-gradient-to-r from-[#3C3A3F] to-[#000000] w-full md:flex justify-center items-center gap-[10px] mt-[15px]" onClick={handleNext}>
            <img src={ctatickicon} alt="" className="w-[20px] h-[20px]" />
            <p className="font-bold text-[16px] leading-[100%] tracking-[0%] text-center text-white">
              Next
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Book;