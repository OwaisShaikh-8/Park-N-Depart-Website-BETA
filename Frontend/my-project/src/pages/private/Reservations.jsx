import React from "react";
import { useState } from "react";

const data = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);
const Reservations = () => {
  const itemsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = data.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      <h2 className="md:text-[30px] text-[20px] leading-[100%] tracking-[0%] text-black mb-[30px]">
        Reservations
      </h2>
      <section className="bg-white p-5 flex flex-col gap-[20px]  rounded-[20px]">
        <span className="justify-between flex">
          <h3 className="uppercase text-[20px] leading-[100%] tracking-[0%] text-[#1C1C1C]">
            Reservations
          </h3>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 19H5V8H19M16 1V3H8V1H6V3H5C3.89 3 3 3.89 3 5V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H19C19.5304 21 20.0391 20.7893 20.4142 20.4142C20.7893 20.0391 21 19.5304 21 19V5C21 4.46957 20.7893 3.96086 20.4142 3.58579C20.0391 3.21071 19.5304 3 19 3H18V1M17 12H12V17H17V12Z"
              fill="#F38030"
            />
          </svg>
        </span>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          <div className="bg-[#F3F3F3] p-[10px] flex justify-between items-center rounded-[10px]  ">
            <span className="font-[700] text-[40px] leading-[100%] tracking-[0%] uppercase text-[#1C1C1C]">
              <h4 className="text-[16px] uppercase leading-[200%] tracking-[0%] font-[700] text-[#797979]">
                New Reservations
              </h4>
              21
            </span>

            <span className="rounded-[10px] p-[10px] bg-[#F38030] text-white font-light">
              Today
            </span>
          </div>
          <div className="bg-[#F3F3F3] p-[10px] flex justify-between items-center rounded-[10px]  ">
            <span className="font-[700] text-[40px] leading-[100%] tracking-[0%] uppercase text-[#1C1C1C]">
              <h4 className="text-[16px] uppercase leading-[200%] tracking-[0%] font-[700] text-[#797979]">
                New Reservations
              </h4>
              21
            </span>

            <span className="rounded-[10px] p-[10px] bg-[#F38030] text-white font-light">
              Today
            </span>
          </div>
          <div className="bg-[#F3F3F3] p-[10px] flex justify-between items-center rounded-[10px]  ">
            <span className="font-[700] text-[40px] leading-[100%] tracking-[0%] uppercase text-[#1C1C1C]">
              <h4 className="text-[16px] uppercase leading-[200%] tracking-[0%] font-[700] text-[#797979]">
                New Reservations
              </h4>
              21
            </span>

            <span className="rounded-[10px] p-[10px] bg-[#F38030] text-white font-light">
              Today
            </span>
          </div>
        </div>
      </section>
      <section className="mt-[30px] p-5 flex flex-col  bg-[#FFFFFF] rounded-[20px]">
        <div className="flex justify-between">
          <div className="flex gap-[30px] items-center">
            <h3 className="uppercase text-[20px] leading-[100%] tracking-[0%] text-[#1C1C1C]">
              All Reservation
            </h3>

            <span className="flex gap-[6px] items-center justify-center">
              <span className="rounded-[2px] h-[13px] w-[13px] border-[3px] border-[#D9D9D9] bg-[#F38030] "></span>{" "}
              Check in
            </span>
            <span className="flex gap-[6px] items-center justify-center">
              <span className="rounded-[2px] h-[13px] w-[13px] border-[3px] border-[#D9D9D9] "></span>{" "}
              Check Out
            </span>
          </div>
          <div className="flex gap-[20px]">
            <span className="font-[700] text-[12px] leading-[100%] tracking-[0%] text-[#7A7A7A] flex items-center p-[10px] rounded-[10px] gap-[5px] bg-[#F2F2F2]">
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
              Today
            </span>
            <span className="w-[1px] h-[100%] bg-[#E3E3E3]"></span>
            <span className="border-[1px] border-[#F0F0F0] p-[10px] flex items-center gap-[5px] bg-[#F0F0F0] rounded-[10px] ">
              <input
                type="text"
                placeholder="Search"
                className="bg-transparent border-none outline-none"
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
          </div>
        </div>

        <div className="mt-[40px]">
          {/* LIST */}
          {/* <ul>
       {currentItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))} 
      </ul> */}

          <div className="flex py-[10px] px-[20px] rounded-[10px] border-[1px] border-[#E7E7E7] items-center">
            <div className="flex">
              <span className="flex flex-col text-[#1C1C1C] font-bold pr-[49px]">
                #87654
                <span className="flex items-center gap-[4px] text-[12px] leading-[100%] tracking-[0%] font-[400]">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3.33333 7.33398L4.33333 4.33398H11.6667L12.6667 7.33398M11.6667 10.6673C11.4015 10.6673 11.1471 10.562 10.9596 10.3744C10.772 10.1869 10.6667 9.93253 10.6667 9.66732C10.6667 9.4021 10.772 9.14775 10.9596 8.96021C11.1471 8.77267 11.4015 8.66732 11.6667 8.66732C11.9319 8.66732 12.1862 8.77267 12.3738 8.96021C12.5613 9.14775 12.6667 9.4021 12.6667 9.66732C12.6667 9.93253 12.5613 10.1869 12.3738 10.3744C12.1862 10.562 11.9319 10.6673 11.6667 10.6673ZM4.33333 10.6673C4.06812 10.6673 3.81376 10.562 3.62623 10.3744C3.43869 10.1869 3.33333 9.93253 3.33333 9.66732C3.33333 9.4021 3.43869 9.14775 3.62623 8.96021C3.81376 8.77267 4.06812 8.66732 4.33333 8.66732C4.59855 8.66732 4.8529 8.77267 5.04044 8.96021C5.22798 9.14775 5.33333 9.4021 5.33333 9.66732C5.33333 9.93253 5.22798 10.1869 5.04044 10.3744C4.8529 10.562 4.59855 10.6673 4.33333 10.6673ZM12.6133 4.00065C12.48 3.61398 12.1067 3.33398 11.6667 3.33398H4.33333C3.89333 3.33398 3.52 3.61398 3.38667 4.00065L2 8.00065V13.334C2 13.5108 2.07024 13.6804 2.19526 13.8054C2.32029 13.9304 2.48986 14.0007 2.66667 14.0007H3.33333C3.51014 14.0007 3.67971 13.9304 3.80474 13.8054C3.92976 13.6804 4 13.5108 4 13.334V12.6673H12V13.334C12 13.5108 12.0702 13.6804 12.1953 13.8054C12.3203 13.9304 12.4899 14.0007 12.6667 14.0007H13.3333C13.5101 14.0007 13.6797 13.9304 13.8047 13.8054C13.9298 13.6804 14 13.5108 14 13.334V8.00065L12.6133 4.00065Z"
                      fill="#F38030"
                    />
                  </svg>
                  Sonata - HAF 7265
                </span>
              </span>
              <span className="flex items-center gap-[6px] pr-[29px]">
                <figure className="p-1 rounded-full flex justify-center items-center bg-[#FEF3EB] w-fit">
                  <svg
                    width="7"
                    height="7"
                    viewBox="0 0 7 7"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3.5 0C3.96413 0 4.40925 0.184374 4.73744 0.512563C5.06563 0.840752 5.25 1.28587 5.25 1.75C5.25 2.21413 5.06563 2.65925 4.73744 2.98744C4.40925 3.31563 3.96413 3.5 3.5 3.5C3.03587 3.5 2.59075 3.31563 2.26256 2.98744C1.93437 2.65925 1.75 2.21413 1.75 1.75C1.75 1.28587 1.93437 0.840752 2.26256 0.512563C2.59075 0.184374 3.03587 0 3.5 0ZM3.5 4.375C5.43375 4.375 7 5.15812 7 6.125V7H0V6.125C0 5.15812 1.56625 4.375 3.5 4.375Z"
                      fill="#F38030"
                    />
                  </svg>
                </figure>
                <span>
                  <h5 className="font-[700] text-[14px] leading-[100%] tracking-[0%]">Abubakar Sherazi</h5>
                  <p className="text-[12px] leading-[150%] tracking-[0%]">+92 315 5644694</p>
                </span>
              </span>
            </div>

            <span className="w-[1px] h-[55px] bg-[#E3E3E3]"></span>

            <div className="flex flex-col gap-[10px] px-[32px] items-center">
                <span className="text-[16px] uppercase leading-[100%] tracking-[0%] text-[#1C1C1C]  gap-[4px]">12/12/2024 - 12:00pm <span className="rounded-[20px] py-[4px] px-[8px] text-[12px] leading-[100%] tracking-[0%] text-white bg-[#F38030]">Check in</span></span>
                <span className="text-[16px] uppercase leading-[100%] tracking-[0%] text-[#1C1C1C]  gap-[4px]">12/12/2024 - 12:00pm <span className="rounded-[20px] py-[4px] px-[8px] text-[12px] leading-[100%] tracking-[0%] bg-[#F380301A] text-[#F38030] ">Check Out</span></span>
            </div>

            <span className="w-[1px] h-[55px] bg-[#E3E3E3]"></span>

            <div className="flex gap-[5px]">
              <span className="text-[16px] leading-[120%] tracking-[0%] uppercase flex flex-col font-bold items-center px-[30px]">
                <span className="py-[4px] px-[8px] font-[400] text-[14px] leading-[100%] bg-[#F380301A] text-[#F38030] rounded-[20px] capitalize">Subtotal</span>
                $48.95
              </span>
              <span className="text-[16px] leading-[120%] tracking-[0%] uppercase flex flex-col font-bold items-center px-[30px]">
                <span className="py-[4px] px-[8px] font-[400] text-[14px] leading-[100%] bg-[#F380301A] text-[#F38030] rounded-[20px] capitalize">Subtotal</span>
                $48.95
              </span>
              <span className="text-[16px] leading-[120%] tracking-[0%] uppercase flex flex-col font-bold items-center px-[30px]">
                <span className="py-[4px] px-[8px] font-[400] text-[14px] leading-[100%] bg-[#F380301A] text-[#F38030] rounded-[20px] capitalize">Subtotal</span>
                $48.95
              </span>
              <span className="text-[16px] leading-[120%] tracking-[0%] uppercase flex flex-col font-bold items-center px-[30px]">
                <span className="py-[4px] px-[8px] font-[400] text-[14px] leading-[100%] bg-[#F380301A] text-[#F38030] rounded-[20px] capitalize">Subtotal</span>
                $48.95
              </span>
            </div>

          </div>

          {/* PAGINATION */}
          <div className="flex gap-[8px] w-fit mx-auto mt-[20px]">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              Prev
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={
                  currentPage === index + 1 ? "font-bold" : "font-normal"
                }
              >
                {index + 1}
              </button>
            ))}

            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reservations;
