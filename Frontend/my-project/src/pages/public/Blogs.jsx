import React from "react";

const Blogs = () => {
  const blogData = [
    {
      topic: "Web Development",
      title: "The Future of Web Development",
      date: "12/12/2024",
      description:
        "Web development is evolving rapidly with modern frameworks, AI-powered tools, and performance-focused architectures shaping the future of digital experiences.",
    },
    {
      topic: "UX Design",
      title: "Why User Experience Matters",
      date: "11/12/2024",
      description:
        "A well-designed user experience improves engagement, builds trust, and directly impacts conversion rates in modern web applications.",
    },
    {
      topic: "Scalability",
      title: "Building Scalable Applications",
      date: "10/12/2024",
      description:
        "Scalable applications are designed to handle growth efficiently by using modular architecture, optimized databases, and cloud-based solutions.",
    },
  ];

  return (
    <div className="bg-[#fafafa] pt-[165px] pb-[99px] ">
      <div className="container ">
        <h2 className="font-[700] text-[46px] leading-[46px] text-[#3C3A3F]">
          Blogs
        </h2>
        <p className="text-[12px] mt-[12px] text-[#3C3A3F]">
          Lorem ipsum dolor sit amet consectetur. Faucibus etiam tempus lorem
          condimentum nibh pretium hendrerit. Nec aliquam pulvinar risus purus
          eleifend aliquet.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] mt-[30px]">
          {blogData.map((blog, index) => (
            <div
              key={index}
              className="rounded-[20px] py-[20px] px-[16px] bg-white"
            >
              <div className="bg-[#D9D9D9] flex items-end h-[150px] pl-[14px] pb-[10px] rounded-[10px]">
                <span className="bg-[#F38030] py-[8px] px-[10px] text-white rounded-[5px]">
                  {blog.topic}
                </span>
              </div>

              <div className="flex justify-between items-center mt-[20px]">
                <span className="flex gap-[4px] flex-col">
                  <h4 className="title text-[20px] font-[700] leading-[100%] tracking-[0%]">
                    {blog.title}
                  </h4>
                  <p className="text-[#F38030] font-[400] text-[12px] tracking-[0%]">
                    {blog.date}
                  </p>
                </span>

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13.1381 5.71231L5.71347 13.1369M13.1381 5.71231V13.1369M13.1381 5.71231H5.71347"
                    stroke="#F38030"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p className="mt-[20px] text-[14px] leading-[140%] tracking-[0%]">
                {blog.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blogs;
