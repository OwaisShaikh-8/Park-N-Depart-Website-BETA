import React from "react";
import { useState} from "react";
import AddPackagesModal from "../../components/AddPackagesModal";
import PackageCard from "../../components/PackageCard";

const Packages = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);


  return (
    <div>
      <h2 className="md:text-[30px] text-[20px] leading-[100%] tracking-[0%] text-black">
        Packages
      </h2>
      <section className="mt-5 p-[20px] rounded-[20px] bg-[#FFFFFF]">
        <div className="flex justify-between">
            <h3 className="uppercase md:text-[20px] text-[16px] leading-[100%] tracking-[0%] flex flex-col lg:gap-0 gap-[10px] ">All packages <span className="flex lg:hidden">
              
              Daily rate: $10.95</span></h3>
          <span className=" flex gap-[20px] items-center">
            <p className="text-[20px] leading-[100%] tracking-[0%] hidden lg:flex">Daily rate: $10.95</p>
            <button className="h-[22px] w-[22px] rounded-[3px] bg-[#F3F3F3] flex items-center justify-center">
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
            </button>
            <button onClick={setIsModalOpen} className="font-[700] text-[12px] leading-[100%] tracking-[0%] rounded-[10px] p-[10px] bg-[#1C1C1C] text-[#FFFFFF]">
              Add New
            </button>
          </span>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-[20px]">
          <PackageCard/>
          <PackageCard/>
          <PackageCard/>
          <PackageCard/>
          <PackageCard/>
        </div>
      </section>
      <AddPackagesModal isOpen={isModalOpen} setIsOpen={setIsModalOpen}/>
    </div>
  );
};

export default Packages;
