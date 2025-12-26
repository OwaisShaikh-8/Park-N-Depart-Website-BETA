import React, { useState } from "react";

const Faq = () => {
  const random = [
    {
      title: "Unclear Requirements",
      description:
        "The project details are not fully defined, which may lead to confusion and unexpected changes during development.",
    },
    {
      title: "Budget Constraints",
      description:
        "Limited budget allocation could restrict feature implementation and affect overall quality.",
    },
    {
      title: "Timeline Risks",
      description:
        "A tight schedule increases the possibility of rushed development and insufficient testing.",
    },
    {
      title: "Technical Limitations",
      description:
        "Some requested features may not be fully supported by the current technology stack.",
    },
    {
      title: "Communication Gaps",
      description:
        "Lack of consistent communication can result in misunderstandings and delayed decision-making.",
    },
  ];

  const [open, setOpen] = useState(null);

  function toggle(index) {
    setOpen(open === index ? null : index);
  }

  return (
    <div className="bg-[#fafafa] pt-[197px] pb-[36px]">
      <div className="container">
        <h2 className="font-[700] text-[46px] leading-[46px] text-[#3C3A3F]">
          Frequently Asked Questions
        </h2>

        <p className="text-[12px] mt-[12px] text-[#3C3A3F]">
          Lorem ipsum dolor sit amet consectetur. Faucibus etiam tempus lorem.
        </p>

        <div className="mt-[36px] flex flex-col gap-[10px]">
          {random.map((item, index) => (
            <div
              key={index}
              className="mb-4 border-b pb-4 bg-[white] p-[20px] rounded-[10px]"
            >
              <div className="flex justify-between items-center">
                <span className="text-[] text-[20px] leading-[140%] tracking-[0px] font-[700]">{item.title}</span>

                <button onClick={() => toggle(index)}>
                  {open === index ? (
                    /* minus */
                    <svg width="24" height="24" viewBox="0 0 24 24">
                      <path fill="#707070" d="M19 13H5v-2h14z" />
                    </svg>
                  ) : (
                    /* plus */
                    <svg width="24" height="24" viewBox="0 0 24 24">
                      <path
                        fill="#707070"
                        d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"
                      />
                    </svg>
                  )}
                </button>
              </div>

              {open === index && (
                <p className="text-16px font-[700] leading-[136%] tracking-[0px] text-[#3C3A3F] ">{item.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Faq;
