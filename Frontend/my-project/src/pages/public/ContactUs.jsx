import React from "react";

const ContactUs = () => {
  return (
    <div className="bg-[#fafafa] pt-[165px] pb-[64px]">
      <div className="container">
        <h2 className="font-[700] text-[46px] leading-[46px] text-[#3C3A3F]">Contact Us</h2>
        <p className="text-[12px] mt-[12px] text-[#3C3A3F]">
          Lorem ipsum dolor sit amet consectetur. Faucibus etiam tempus lorem
          condimentum nibh pretium hendrerit. Nec aliquam pulvinar risus purus
          eleifend aliquet.
        </p>

        <form
          action=""
          className="grid grid-cols-2 gap-[30px] md:max-w-[630px] max-w-full w-full mt-[30px]"
        >
          {/* First two inputs */}
          <input
            type="text"
            className="p-[25px] col-span-2 md:col-span-1 placeholder-[#797979] outline-none border border-none rounded-md w-full"
            placeholder="Fullname"
          />
          <input
            type="email"
            className="p-[25px] col-span-2 md:col-span-1 placeholder-[#797979] outline-none border border-none rounded-md w-full"
            placeholder="Email"
          />

          {/* Select dropdown */}
          <select
            name=""
            id=""
            className="col-span-2 p-[25px] placeholder-[#797979] outline-none border border-none rounded-md w-full"
          >
            <option value="">Option 1</option>
            <option value="">Option 2</option>
            <option value="">Option 3</option>
          </select>

          {/* Extra input */}
          <input
            type="text"
            className="col-span-2 p-[25px] placeholder-[#797979] outline-none border border-none rounded-md w-full"
            placeholder="Reservation ID"
          />

          {/* Textarea */}
          <textarea
            name=""
            id=""
            className="resize-none col-span-2 p-[25px] placeholder-[#797979] outline-none border border-none rounded-md w-full"
            placeholder="Enter your message"
          ></textarea>

          {/* Button */}
          <button
            type="submit"
            className="col-span-2 p-[25px] bg-[#F38030] text-white font-semibold rounded-md hover:bg-[#e69514] transition-all"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
