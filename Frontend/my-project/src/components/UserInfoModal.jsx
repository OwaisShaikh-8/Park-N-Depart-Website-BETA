import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setCustomerInfo } from "../redux/slice/bookingSlice.js"; // adjust path if needed

const UserInfoModal = ({ isOpen, setIsOpen }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    carMake: "",
    carModel: "",
    color: "",
    phone: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dispatch to Redux
    dispatch(setCustomerInfo(formData));
    // Close the modal
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-[10px] border-[1px] p-[30px] relative max-w-[540px] w-full">
        <h2 className="text-[24px] leading-[100%] tracking-[0%] text-[#2B2B2B]">
          Before you forget
        </h2>
        <p className="text-[12px] leading-[17px] tracking-[0%] text-[#707070]">
          *Mandatory field
        </p>

        <form className="grid grid-cols-3 mt-4 gap-[20px]" onSubmit={handleSubmit}>
          <label className="col-span-3 text-[12px] flex flex-col gap-[6px]">
            Full Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full border text-[14px] p-[17px] rounded-[10px] bg-[#FAFAFA] border-[#E8E8E8]"
              required
            />
          </label>

          <label className="col-span-1 text-[12px] flex flex-col gap-[6px]">
            Car Make
            <input
              type="text"
              name="carMake"
              value={formData.carMake}
              onChange={handleChange}
              placeholder="Car Make"
              className="w-full border text-[14px] p-[17px] rounded-[10px] bg-[#FAFAFA] border-[#E8E8E8]"
              required
            />
          </label>

          <label className="col-span-1 text-[12px] flex flex-col gap-[6px]">
            Model
            <input
              type="text"
              name="carModel"
              value={formData.carModel}
              onChange={handleChange}
              placeholder="Car Model"
              className="w-full border text-[14px] p-[17px] rounded-[10px] bg-[#FAFAFA] border-[#E8E8E8]"
              required
            />
          </label>

          <label className="col-span-1 text-[12px] flex flex-col gap-[6px]">
            Color
            <input
              type="text"
              name="color"
              value={formData.color}
              onChange={handleChange}
              placeholder="Color"
              className="w-full border text-[14px] p-[17px] rounded-[10px] bg-[#FAFAFA] border-[#E8E8E8]"
              required
            />
          </label>

          <label className="col-span-3 text-[12px] flex flex-col gap-[6px]">
            Phone Number
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone Number"
              className="w-full border text-[14px] p-[17px] rounded-[10px] bg-[#FAFAFA] border-[#E8E8E8]"
              required
            />
          </label>

          <button
            type="submit"
            className="col-span-3 py-[17px] text-white bg-[#F38030] mt-[10px]"
          >
            Continue
          </button>
        </form>

        <hr className="mt-[30px]" />
        <p className="text-[12px] leading-[20px] tracking-[0%] mt-[30px] text-[#2B2B2B]">
          If you have any questions or concerns, contact us at{" "}
          <span className="font-[500] underline">support@parkndepart.com</span>
        </p>
      </div>
    </div>
  );
};

export default UserInfoModal;
