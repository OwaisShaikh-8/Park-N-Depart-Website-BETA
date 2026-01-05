import React, { useState } from "react";

const AddTaxModal = ({ isOpen, setIsOpen }) => {
  const [formData, setFormData] = useState({
    title: "",
    chargeType: "",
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
    alert(formData);
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-[10px] border p-[30px] relative max-w-[540px] w-full">
        <h2 className="text-[24px] text-[#2B2B2B]">
          Add New Package
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-[30px] flex flex-col gap-[20px]"
        >
          {/* TITLE */}
          <label className="text-[12px] flex flex-col gap-[6px]">
            Enter Title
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

          {/* CHARGE TYPE */}
          <label className="text-[12px] flex flex-col gap-[6px]">
            Select charge type
            <select
              name="chargeType"
              value={formData.chargeType}
              onChange={handleChange}
              className="w-full border text-[14px] p-[17px] rounded-[10px] bg-[#FAFAFA] border-[#E8E8E8]"
              required
            >
              <option value="" disabled>
                Select charge type
              </option>
              <option value="fixed">Fixed</option>
              <option value="hourly">Hourly</option>
              <option value="percentage">Percentage</option>
            </select>
          </label>

          {/* ACTION BUTTONS */}
          <div className="flex gap-[10px]">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="bg-[#F3F3F3] rounded-[10px] py-[17px] px-[16px] font-[500]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="flex-1 bg-[#F38030] rounded-[10px] py-[17px] px-[12px] font-[500] text-white"
            >
              Add
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTaxModal;
