import React, { useState } from "react";

const AddPackagesModal = ({ isOpen, setIsOpen }) => {
  const [formData, setFormData] = useState({
    title: "",
    nickname: "",
    amount: "",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    // e.preventDefault();
    // Dispatch to Redux
    // Close the modal
    alert(formData)
    setIsOpen(false);
  };

  const closeModal = () => {
    setIsOpen(false);        
  };
  

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-[10px] border-[1px] p-[30px] relative max-w-[540px] w-full">
        <span className="flex justify-between items-center">
          {" "}
          <h2 className="text-[24px] leading-[100%] tracking-[0%] text-[#2B2B2B]">
            Add New Package
          </h2>
          <button className="flex items-center gap-[5px] bg-[#F3F3F3] p-[10px] rounded-[10px]">
            Upload Icon{" "}
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.41536 9.33398V4.57982L4.8987 6.09648L4.08203 5.25065L6.9987 2.33398L9.91536 5.25065L9.0987 6.09648L7.58203 4.57982V9.33398H6.41536ZM3.4987 11.6673C3.17786 11.6673 2.90331 11.5532 2.67503 11.3249C2.44675 11.0966 2.33242 10.8219 2.33203 10.5007V8.75065H3.4987V10.5007H10.4987V8.75065H11.6654V10.5007C11.6654 10.8215 11.5512 11.0962 11.3229 11.3249C11.0947 11.5536 10.8199 11.6677 10.4987 11.6673H3.4987Z"
                fill="#1C1C1C"
              />
            </svg>
          </button>
        </span>

        <form action="" className="mt-[30px] flex flex-col gap-[20px]">
            <label className="col-span-3 text-[12px] flex flex-col gap-[6px]">
            Enter title
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter tax/fee title"
              className="w-full border text-[14px] p-[17px] rounded-[10px] bg-[#FAFAFA] border-[#E8E8E8]"
              required
            />
          </label>
            <label className="col-span-3 text-[12px] flex flex-col gap-[6px]">
            Enter Nickname
            <input
              type="text"
              name="nickname"
              value={formData.nickname}
              onChange={handleChange}
              placeholder="Enter Nickname"
              className="w-full border text-[14px] p-[17px] rounded-[10px] bg-[#FAFAFA] border-[#E8E8E8]"
              required
            />
          </label>
            <label className="col-span-3 text-[12px] flex flex-col gap-[6px]">
            Enter Amount
            <input
              type="text"
              name="name"
              value={formData.amount}
              onChange={handleChange}
              placeholder="$0.00"
              className="w-full border text-[14px] p-[17px] rounded-[10px] bg-[#FAFAFA] border-[#E8E8E8]"
              required
            />
          </label>
          <span className="flex gap-[10px]">
            <button type="cancel" onClick={closeModal} className="w-fit bg-[#F3F3F3] rounded-[10px] py-[17px] px-[12px] font-[500] leading-[100%] tracking-[0%] ">Cancel</button>
            <button type="submit" onClick={handleSubmit} className="w-full bg-[#F38030] rounded-[10px] py-[17px] px-[12px] font-[500] leading-[100%] tracking-[0%] text-white">Add</button>
          </span>
        </form>
      </div>
    </div>
  );
};

export default AddPackagesModal;
