import React from "react";
import googleIcon from "../../assets/icons/google-icon.png";
import appleIcon from "../../assets/icons/apple-icon.png";
import cashAppIcon from "../../assets/icons/cash-app-icon.png";
import paypalIcon from "../../assets/icons/paypal-icon.png";
import UserInfoModal from "../../components/UserInfoModal";
import { useState, useEffect } from "react";
import dayjs from "dayjs";
import { useDispatch, useSelector } from "react-redux";
import { useAddBookingMutation } from "../../services/booking-api";
import { resetBooking } from "../../redux/slice/bookingSlice";
const Payment = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addBooking, { isLoading, isSuccess, error }] = useAddBookingMutation();
  const { booking } = useSelector((state) => state);
  const { checkInTime, checkOutTime, parkingOptions, customerInfo } = booking;

const dispatch = useDispatch();

  useEffect(() => {
    setIsModalOpen(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault()
    addBooking(booking) // call the mutation
      .unwrap() // unwrap to get real response or throw error
      .then((response) => {
        console.log("Booking added:", response);
        dispatch(resetBooking()); // reset your form/state here
      })
      .catch((error) => {
        console.error("Failed to add booking:", error);
      });
  };

  const { outdoorvalet } = parkingOptions;
  const { name } = customerInfo;

  const formattedCheckIn = checkInTime
    ? dayjs(checkInTime).format("MMM DD, YYYY - hh:mm A")
    : "-";
  const formattedCheckOut = checkOutTime
    ? dayjs(checkOutTime).format("MMM DD, YYYY - hh:mm A")
    : "-";

  return (
    <div className="pt-[115px] bg-[#FAFAFA] pb-[263px]">
      <div className="w-full bg-[#EEEEEE] py-[29px] mb-[70px]">
        <ul className="container mx-auto justify-center w-fit font-bold text-[16px] leading-[100%] tracking-[0%] text-center text-[#707070] flex gap-[20px] items-center ">
          <li
            className={`flex gap-[12px] items-center ${
              formattedCheckIn ? "text-[blue]" : "text-[#707070]"
            }`}
          >
            Select Parking
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.3346 4L6.0013 11.3333L2.66797 8"
                stroke="#707070"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </li>

          <li>
            <div className="border-b border-gray-500"></div>
          </li>
          <li
            className={`flex gap-[12px] items-center ${
              name ? "text-[blue]" : "text-[#707070]"
            }`}
          >
            Enter Information
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.3346 4L6.0013 11.3333L2.66797 8"
                stroke="#707070"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </li>

          <li>
            <div className="border-b border-gray-500 max-w-[128px] w-full"></div>
          </li>
          <li className="flex gap-[12px] items-center">
            Payment
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M13.3346 4L6.0013 11.3333L2.66797 8"
                stroke="#707070"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </li>
        </ul>
      </div>
      <div className="container justify-between flex flex-col md:flex-row">
        <div className="left md:max-w-[350px] max-w-[100%] w-full order-2 md:order-1 mt-[50px] md:mt-0">
          <h3 className="font-normal text-[24px] leading-[100%] tracking-[0%] text-center text-[#2B2B2B]">
            Select Payment Method
          </h3>
          <h5 className="font-normal text-[16px] leading-[17px] tracking-[0%] text-center mt-[20px] text-[#707070]">
            Direct Pay using Wallets
          </h5>
          <span
            className="border border-[2px] border-[#C4C4C4] rounded-[10px] flex gap-[15px] justify-center py-[17px]
 mt-[30px] mb-[20px] "
          >
            <img src={googleIcon} className="h-[17px] w-[17px]" alt="" />
            <p className="font-medium text-[16px] leading-[100%] tracking-[0]">
              Google Pay
            </p>
          </span>
          <span
            className="border border-[2px] rounded-[10px] flex gap-[10px] justify-center py-[17px]
  mb-[20px] bg-[#2B2B2B]"
          >
            <img
              src={appleIcon}
              className="h-[17px] w-[17px] filter brightness-0 invert"
              alt=""
            />
            <p className="font-medium text-[16px] leading-[100%] tracking-[0] text-white">
              Apple Pay
            </p>
          </span>

          <span
            className="border rounded-[10px] flex gap-[10px] justify-center py-[17px]
  mb-[20px] bg-[#FFFFFF]"
          >
            <img src={cashAppIcon} className="h-[17px] w-[17px] " alt="" />
            <p className="font-medium text-[16px] leading-[100%] tracking-[0] text-[#2B2B2B]">
              Cash App Pay
            </p>
          </span>
          <span
            className="border rounded-[10px] flex gap-[10px] justify-center py-[17px]
   bg-[#FFFFFF]"
          >
            <img src={paypalIcon} className="h-[17px] w-[17px] " alt="" />
            <p className="font-medium text-[16px] leading-[100%] tracking-[0] text-[#2B2B2B]">
              Paypal
            </p>
          </span>
          <hr className="max-w-[320px] mt-[30px] mb-[15px] mx-auto" />
          <span
            className="border rounded-[10px] flex gap-[10px] justify-center py-[17px]
   bg-[#33DDB3]"
          >
            <p className="font-medium text-[16px] leading-[100%] tracking-[0] text-[#2B2B2B]">
              Pay with
            </p>
            <img src={paypalIcon} className="h-[17px] w-[17px] " alt="" />
          </span>
          <form action="" className="grid grid-cols-2 gap-[17px] mt-[17px]">
            <input
              type="text"
              placeholder="Card Holder Name"
              className="border p-[17px] placeholder-[#9F9F9F] rounded-[10px]  col-span-2
"
            />
            <input
              type="text"
              placeholder="Card Number"
              className="border p-[17px] placeholder-[#9F9F9F] rounded-[10px]  col-span-2
"
            />
            <input
              type="text"
              placeholder="Card Number"
              className="border p-[17px] placeholder-[#9F9F9F] rounded-[10px] "
            />
            <input
              type="text"
              placeholder="CVC"
              className="border p-[17px] placeholder-[#9F9F9F] rounded-[10px] "
            />
            <button
              onClick={handleSubmit}
              className="p-[17px] placeholder-[white] col-span-2 bg-[#F38030] rounded-[10px] text-white"
            >
              Pay Now
            </button>
          </form>
        </div>
        <div className="right bg-[#FFFFFF] p-[15px] md:max-w-[350px] max-w-[100%] w-full  rounded-[10px] order-1 md:order-2">
          <span className="pl-[17px] p-[10px] flex border border-[#E8E8E8] rounded-[10px] justify-between">
            <input type="text" placeholder="Enter Promo Code" />
            <span className="h-[30px] w-[30px] bg-[#F38030] flex items-center justify-center rounded-[5px]">
              <svg
                width="11"
                height="9"
                viewBox="0 0 11 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M0.378906 3.83984L3.37891 7.33984L9.87891 0.339844"
                  stroke="white"
                />
              </svg>
            </span>
          </span>
          <h4 className="text-[16px] text-center my-[15px]">
            Reservation Details
          </h4>
          <hr />
          <div className="bg-[#F0F0F0] p-[10px] rounded-[10px] my-[15px]">
            <p className="text-[#626262] leading-[100%] tracking-[0%] text-[12px] ">
              Reservation Summary
            </p>
            <hr className="my-[14px]" />
            <span className=" flex justify-between text-[#3C3A3F] ">
              Airport: <span className="font-bold">LGA - LaGuardia</span>
            </span>
            <span className=" flex justify-between text-[#3C3A3F] my-[10px]">
              Check In: <span className="font-bold">{formattedCheckIn}</span>
            </span>
            <span className=" flex justify-between text-[#3C3A3F] ">
              Check Out: <span className="font-bold">{formattedCheckOut}</span>
            </span>
            <hr className="my-[14px]" />
            <span className=" flex justify-between text-[#3C3A3F] mb-[10px] ">
              Selected Quote:
              <span className="font-bold">
                {outdoorvalet ? "Outdoor valet" : "Outdoor Selfpark"}
              </span>
            </span>
            <span className=" flex justify-between text-[#3C3A3F] ">
              Add-on service:<span className="font-bold">--</span>
            </span>
          </div>
          <span className="flex justify-between text-[#3C3A3F] text-[16px]">
            <span>Subtotal:</span>
            <span className="font-bold">
              {outdoorvalet ? "$12.95" : "$24.95"}
            </span>
          </span>
          <span className="flex justify-between text-[#3C3A3F] text-[16px] my-[15px]">
            <span>Lot Taxes & Fees:</span>
            <span className="font-bold">--</span>
          </span>
          <span className="flex justify-between text-[#3C3A3F] text-[16px] mb-[15px]">
            <span>Discount:</span>
            <span className="font-bold">$00.00</span>
          </span>
          <span className="flex justify-between text-[#3C3A3F] text-[16px]">
            <span>Total:</span>
            <span className="font-bold">
              {outdoorvalet ? "$12.95" : "$24.95"}
            </span>
          </span>

          <hr className="my-[15px]" />

          <span className="flex justify-between text-[16px] text-[#3C3A3F]">
            Due Now:
            <span className="text-[#F38030] text-[21px] font-medium">
              {outdoorvalet ? "$12.95" : "$24.95"}
            </span>
          </span>
        </div>
      </div>
      <UserInfoModal isOpen={isModalOpen} setIsOpen={setIsModalOpen} />{" "}
    </div>
  );
};

export default Payment;
