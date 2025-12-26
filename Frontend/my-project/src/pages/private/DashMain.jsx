import React from "react";

const DashMain = () => {
  const quotes = [
    {
      id: 1,
      title: "sedan",
      price: "$12.95",
      svg: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 43.3591C0.31325 42.4295 0.677024 41.51 ... fill="#F38030"/>
</svg>`,
    },
    {
      id: 2,
      title: "SUV",
      price: "$12.95",
      svg: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_889_10353)">
<path d="M79.9963 47.2517C79.162 47.9754 ... fill="#F38030"/>
</g>
</svg>`,
    },
    {
      id: 3,
      title: "Jeep Wrangler/Minivan/Escalade",
      price: "$12.95",
      svg: `<svg width="80" height="80" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_889_10358)">
<path d="M-0.000890289 30.873C0.462898 30.7138 ... fill="#F38030"/>
</g>
</svg>`,
    },
  ];

  return (
    <div>
      <h2 className="md:text-[30px] text-[20px] leading-[100%] tracking-[0%] text-black">
        Dashboard
      </h2>
      <section className="mt-[10px] lg:mt-[20px] mb-[30px] flex gap-3 flex-col lg:flex-row">
        <div className="left max-w-[100%] lg:max-w-[50%] w-full p-[20px] rounded-[20px] bg-white flex flex-col gap-[20px]">
          <span className="flex justify-between text-[16px] lg:text-[20px] leading-[100%] tracking-[0%] uppercase text-[#1C1C1C]">
            Reservation
            <svg
              className="w-[20px] h-[20px] lg:h-[24px] lg:w-[24px]"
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
          <span className="rounded-[10px] p-[10px] flex justify-between bg-[#F3F3F3]">
            <h3 className="font-[700] lg:text-[40px] text-[24px] leading-[100%] tracking-[0%] uppercase ">
              $1,902.96
            </h3>
            <span className="lg:py-[10px] py-[8px] px-[10px] rounded-[10px] text-[12px] lg:text-[16px] leading-[100%] tracking-[0%] bg-[#F38030] text-white capitalize font-thin">
              today
            </span>
          </span>
          <span className="rounded-[10px] p-[10px] flex justify-between bg-[#F3F3F3]">
            <h3 className="font-[700] lg:text-[40px] text-[24px] leading-[100%] tracking-[0%] uppercase ">
              $13,319.72
            </h3>
            <span className="lg:py-[10px] py-[8px] px-[10px] rounded-[10px] text-[12px] lg:text-[16px] leading-[100%] tracking-[0%] bg-[#F38030] text-white capitalize font-thin">
              this week
            </span>
          </span>
          <span className="rounded-[10px] p-[10px] flex justify-between bg-[#F3F3F3]">
            <h3 className="font-[700] lg:text-[40px] text-[24px] leading-[100%] tracking-[0%] uppercase ">
              $53,282.88
            </h3>
            <span className="lg:py-[10px] py-[8px] px-[10px] rounded-[10px] text-[12px] lg:text-[16px] leading-[100%] tracking-[0%] bg-[#F38030] text-white capitalize font-thin">
              This month
            </span>
          </span>
        </div>

        <div className="right max-w-[100%] lg:max-w-[50%] w-full p-[20px] rounded-[20px] bg-white flex flex-col gap-[20px]">
          <span className="flex justify-between text-[16px] lg:text-[20px] leading-[100%] tracking-[0%] uppercase text-[#1C1C1C]">
            Revenue
            <svg
              className="w-[20px] h-[20px] lg:h-[24px] lg:w-[24px]"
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
          <span className="rounded-[10px] p-[10px] flex justify-between bg-[#F3F3F3]">
            <h3 className="font-[700] lg:text-[40px] text-[24px] leading-[100%] tracking-[0%] uppercase ">
              18
            </h3>
            <span className="lg:py-[10px] py-[8px] px-[10px] rounded-[10px] text-[12px] lg:text-[16px] leading-[100%] tracking-[0%] bg-[#F38030] text-white capitalize font-thin">
              today
            </span>
          </span>
          <span className="rounded-[10px] p-[10px] flex justify-between bg-[#F3F3F3]">
            <h3 className="font-[700] lg:text-[40px] text-[24px] leading-[100%] tracking-[0%] uppercase ">
              117
            </h3>
            <span className="lg:py-[10px] py-[8px] px-[10px] rounded-[10px] text-[12px] lg:text-[16px] leading-[100%] tracking-[0%] bg-[#F38030] text-white capitalize font-thin">
              this week
            </span>
          </span>
          <span className="rounded-[10px] p-[10px] flex justify-between bg-[#F3F3F3]">
            <h3 className="font-[700] lg:text-[40px] text-[24px] leading-[100%] tracking-[0%] uppercase ">
              504
            </h3>
            <span className="lg:py-[10px] py-[8px] px-[10px] rounded-[10px] text-[12px] lg:text-[16px] leading-[100%] tracking-[0%] bg-[#F38030] text-white capitalize font-thin">
              This month
            </span>
          </span>
        </div>
      </section>

      <section className="bg-white p-[10px] lg:p-[20px] rounded-[10px] lg:rounded-[20px] flex flex-col gap-[10px]">
        <span className="text-[16px] md:text-[20px] leading-[100%] tracking-[0%] uppercase flex justify-between">
          Current rates and packages
          <svg
            className="w-5 h-5 md:w-6 md:h-6"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 1L17.74 3.75L15 5L17.74 6.26L19 9L20.25 6.26L23 5L20.25 3.75M9 4L6.5 9.5L1 12L6.5 14.5L9 20L11.5 14.5L17 12L11.5 9.5M19 15L17.74 17.74L15 19L17.74 20.25L19 23L20.25 20.25L23 19L20.25 17.74"
              fill="#F38030"
            />
          </svg>
        </span>
        <span className="bg-[#1C1C1C] uppercase  text-[16px] hidden lg:flex flex-col leading-[100%] tracking-[0%] text-[#797979] p-[10px] rounded-[10px]">
          blackout
          <p className="text-white font-[700] uppercase text-[16px] lg:text-[20px] leading-[100%] tracking-[0%] mt-1 ">
            10 April 2024 - 15 April 2024
          </p>
        </span>
        <span className="bg-[#1C1C1C] uppercase  text-[16px] flex flex-col leading-[100%] tracking-[0%] text-[#797979] p-[10px] rounded-[10px]">
          Daily Rate
          <p className="text-white font-[700] uppercase text-[16px] lg:text-[20px] leading-[100%] tracking-[0%] mt-1 ">
            $12.95
          </p>
        </span>

        <div className="flex gap-5">
          <div className="left flex-col rounded-[10px] flex gap-[10px] bg-[#F3F3F3] max-w-[100%] lg:max-w-[60%] w-full p-[10px] ">
            <h4 className="font-bold text-[16px] leading-[100%] tracking-[0%] uppercase text-[#797979] ">
              Quote packages
            </h4>
            {quotes.map((item) => (
              <span
                key={item.id}
                className="border flex justify-between items-center p-3"
              >
                <span>
                  <p className="uppercase text-[20px] leading-[100%] flex items-center gap-2">
                    {item.title}

                    {/* info icon */}
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 20 20"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M9.16406 14.166H10.8307V9.16601H9.16406V14.166ZM9.99739 7.49935C10.2335 7.49935 10.4316 7.41935 10.5916 7.25935C10.7516 7.09935 10.8313 6.90157 10.8307 6.66601C10.8307 6.4299 10.7507 6.23213 10.5907 6.07268C10.4307 5.91324 10.233 5.83324 9.99739 5.83268C9.76128 5.83268 9.56351 5.91268 9.40406 6.07268C9.24462 6.23268 9.16462 6.43046 9.16406 6.66601C9.16406 6.90213 9.24406 7.10018 9.40406 7.26018C9.56406 7.42018 9.76184 7.4999 9.99739 7.49935Z"
                        fill="#797979"
                      />
                    </svg>
                  </p>

                  <p className="text-gray-600">${item.price}</p>
                </span>

                {/* plan svg */}
                <span dangerouslySetInnerHTML={{ __html: item.svg }} />
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default DashMain;
