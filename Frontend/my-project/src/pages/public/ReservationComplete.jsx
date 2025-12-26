import React from "react";
import resIcon from "../../assets/icons/reservation-icon.png";
const ReservationComplete = () => {
  const transportationPoints = [
    "Shuttle runs every 30 minutes, 7 days a week, from 4:00 AM to 10:00 PM.",
    "For parties of more than two passengers, we recommend dropping passengers off at the airport prior to check-in.",
    "Up to four passengers per reservation are allowed for complimentary shuttle service.",
    "Complimentary shuttle service is provided to and from Parking Maniac Airport, Queens, NY only.",
    "Vehicle pickup requests from the venue or airport are subject to an additional fee.",
    "Drop-off requests to locations other than Parking Maniac Airport are subject to an additional fee, to be determined at check-in.",
    "On-demand pickup and drop-off services are available for an additional charge, subject to availability.",
  ];

  const parkingPolicyPoints = [
    "After making a reservation, please text your reservation screen shot to the lot to validate your reservation (number will be emailed in your receipt).",
    "We are located at 60-20 30th Ave, Woodside, NY 11377, approximately 0.8 miles from LGA. Please take EXIT 43 off BQE (I-278) East, Make left on 30th Ave, after STOP sign Enter in to the fenced lot along the BQE (I-278) West ramp. drive all the way to the end on 30th Ave. You will see a fenced parking lot alongside of BQE West Ramp At check-in, please drive up to the lot entrance and be ready to show your reservation confirmation.",
    "All customers must produce printed reservation at time of checking in.",
    "Parking Maniac reserves the right to reject parking rights without printed reservation.",
    "For customers with an SUV/ CROSSOVER/ SUBN CLASSIFIED/ EXTRA LONG/ EXTRA WIDE Altered Suspension vehicles, an additional fee of $5.00/day will be charged at check-in.",
    "For customers with a COMMERCIAL/OVERSIZED vehicle, an additional fee TBD will be charged at check-in (CASH ONLY).",
    "ALL CLASSIC AND ULTRA LUXURY VEHICLES ARE SUBJECT TO ADDITIONAL FEE DETERMINED AT LOT.",
    "All changes / cancellations request must be made prior to your check-in time. Cancellation request made past check-in time will be denied. Reservations cannot be changed or modified after your vehicle is checked-in.",
    "We are not partnered with your air carrier. We take no responsibility for cancelled or delayed flight departure/arrival. All flight inquiry, claims and feed back must be submitted directly to the airline.",
    "This reservation is to park your vehicle for the time and date per your reservation only. We strongly suggest that only vehicle keys should be left with us. We are not responsible for lost keys other than checked-in vehicle. If customer takes the vehicle keys knowingly/unknowingly, customer will be billed additionally for all expenses occur to move vehicle off the way. All dues must be paid before vehicle is released.",
    "Upon returning, after retrieving luggage, call the lot at 718-577-8200 for pick-up and let us know your claim check number and terminal.",
    "To avoid unwanted delays, please text your parking claim check number and description of your vehicle at 718-577-8200 after you board the plane for your return flight to confirm your arrival time with the lot. The crew at the lot will make sure your car is staged in the front for quick check out.",
    "REMINDER - After making a reservation, please text image of your reservation to 718-577-8200.",
    "ATTENTION: For customers with a SUV, Crossover or suburban an additional fee of $5.00/day will be charged at check-in. We follow the NYS DMV vehicle classification code for customers convenience.",
    "For customers with a COMMERCIAL/OVERSIZED vehicle, an additional fee of $10.00/day or higher will be charged at check-in (CASH ONLY). All Pick up trucks installed with greater than 6' bed will be subject to additional charges determined at the lot.",
    "All vehicles installed with extra wide wheels / altered suspensions / Low suspensions will be subject to additional fee determined at check-in.",
    "To prevent damages to our valued customers vehicles, we request that all vehicles must be free of tow balls / bicycle rack / Metal bumper guard or other equipment installed in the hitch to avoid additional charges.",
    "All changes / cancellations requests must be made prior to your check-in time. Cancellation request made past check-in time will be denied. Reservations cannot be changed or modified after your vehicle is checked-in.",
    "We are not partnered with your airline carrier. We take no responsibility for cancelled or delayed flight departure/arrival. All flight inquiry, claims and feed back must be submitted directly to the airline.",
    "This reservation is to park your vehicle for the time and date per your reservation only. We strongly suggest that only vehicle keys should be left with us. We are not responsible for lost keys other than checked-in vehicle keys. If customer takes the vehicle keys knowingly/unknowingly, customer will be billed additionally for all expenses occur to move vehicle off the way. All dues must be paid before vehicle is released.",
  ];

  return (
    <div className="md:pt-[115px] pt-[100px]">
      <div className="bg-[#EEEEEE] flex flex-col md:flex-row justify-between items-center md:px-[30px] px-[20px] py-[20px] mb-[30px]">
        <div className="left flex items-center gap-[10px]">
          <img src={resIcon} alt="" className="w-[44px] h-[39px]" />
          <span>
            <h3 className="text-[24px] leading-[100%] tracking-[0%] text-[#F38030]">
              Your Parking Reservation
            </h3>
            <p className="text-[12px] leading-[17px] tracking-[0%]">
              Thanks for your recent airport parking reservation. Bellow is
              important information about your parking reservation.
            </p>
          </span>
        </div>
        <div className="right md:max-w-[338px] max-w-[100%] w-full flex flex-col gap-[10px] mt-[10px] md:mt-0">
          <div className="flex justify-between ">
            <span>
              <p className="text-[12px] leading-[17px] text-[#707070] ">
                Reservation by:
              </p>
              <p className="text-[#2B2B2B] text-[16px] leading-[17px] tracking-[0%]">
                Abubakar Sherazi
              </p>
            </span>
            <span className="px-[10px] py-[6px] rounded-[10px]  bg-[#DBDBDB]  text-[14px] leading-[17px] tracking-[0%]  flex items-center justify-center">
              Reservation ID #56372
            </span>
          </div>
          <button className="bg-[#F38030] py-[5px] flex justify-center w-full items-center gap-[11px] text-[12px] leading-[17px] tracking-[0%] text-white">
            Download Receipt
            <svg
              width="9"
              height="9"
              viewBox="0 0 9 9"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.33333 4.125V7.33333H0.916667V4.125H0V7.33333C0 7.8375 0.4125 8.25 0.916667 8.25H7.33333C7.8375 8.25 8.25 7.8375 8.25 7.33333V4.125H7.33333ZM4.58333 4.43208L5.77042 3.24958L6.41667 3.89583L4.125 6.1875L1.83333 3.89583L2.47958 3.24958L3.66667 4.43208V0H4.58333V4.43208Z"
                fill="white"
              />
            </svg>
          </button>
        </div>
      </div>
      <div className="container flex gap-[30px]">
        <div className="left md:max-w-[730px] max-w-[100%] w-full">
          <h2 className="text-[24px] leading-[100%] tracking-[0%] text-[#2B2B2B]">
            Reservation Details
          </h2>

          <p className="text-[12px] leading-[17px] tracking-[0%] text-[#707070]">
            You can cancel and edit your reservations until check-in time!
          </p>

          <div className="flex  mt-[30px] gap-[30px] ">
            <div className="left pt-[33px] pb-[15px] px-[15px] bg-[#FAFAFA] rounded-[4px] md:max-w-[350px] max-w-[100%] w-full flex flex-col gap-[3px]">
              <p className="text-[#2B2B2B] text-[16px] leading-[100%] tracking-[0%]">
                Parking Maniac
              </p>
              <p className="text-[#707070] text-[12px] leading-[17px] tracking-[0%]">
                60-20 30th Ave. Woodside, NY 11377
              </p>
              <p className="text-[#707070] text-[12px] leading-[17px] tracking-[0%]">
                7185778200
              </p>
            </div>
            <div className="right bg-[#FAFAFA] px-[15px] pt-[25px] pb-[15px]  rounded-[4px] md:max-w-[350px] max-w-[100%]  w-full">
              <span>
                <p className="font-normal text-[10px] leading-none tracking-normal text-[#707070]">
                  Person Parking:
                </p>
                <p className="font-normal text-[12px] leading-none tracking-normal">
                  Abubakar Sherazi
                </p>
                <div flex className="flex justify-between  mt-[10px]">
                  <span>
                    <p className="font-normal text-[10px] leading-[100%] tracking-[0%] text-[#707070]">
                      Check in
                    </p>
                    <p className="text-[12px] font-normal uppercase leading-[100%] tracking-[0%]">
                      02/09/2024 - 1:58am
                    </p>
                  </span>
                  <span>
                    <p className="font-normal text-[10px] leading-[100%] tracking-[0%] text-[#707070]">
                      Check out
                    </p>
                    <p className="text-[12px] font-normal uppercase leading-[100%] tracking-[0%]">
                      02/15/2024 - 2:23pm
                    </p>
                  </span>
                </div>
              </span>
            </div>
          </div>

          <div className="for-parking-use my-[30px] p-[15px] bg-[#EEEEEE] rounded-[4px]">
            <h4 className="font-normal text-[18px] text-[#2B2B2B] leading-[100%] tracking-[0%]">
              For Parking Lot Use Only
            </h4>
            <div className="bg-[white] p-[10px] mt-[10px]">
              <h4 className="font-normal text-[12px] leading-[100%] tracking-[0%] uppercase text-[#707070]">
                Payment Summary
              </h4>
              <div className=" flex mt-[10px] ">
                <span className="flex flex-col w-[50%]">
                  $10.95<span>Paid</span>
                </span>
                <span className="flex flex-col">
                  $10.95<span>Remaining Balance Due</span>
                </span>
              </div>
            </div>
          </div>

          <div className="parking-lot-details bg-[#EEEEEE] flex flex-col p-[15px] rounded-[4px] gap-[10px]">
            <h3 className="text-[18px] leading-[100%] tracking-[0%] text-[#2B2B2B]">
              Parking Lot Details
            </h3>
            <div className="key-points bg-[white] p-[10px] ">
              <p className="text-[12px] leading-[100%] tracking-[0%] uppercase text-[#707070]">
                Key Points
              </p>
              <ul className="list-disc list-inside mt-[10px]">
                <li>....</li>
              </ul>
            </div>
            <div className="transportation bg-[white] p-[10px] ">
              <p className="text-[12px] leading-[100%] tracking-[0%] uppercase text-[#707070]">
                transportation
              </p>
              <ul className="text-[12px] font-normal leading-[20px] tracking-normal list-disc pl-[15px] mt-[10px]">
                {transportationPoints.map((point, index) => (
                  <li key={index} className="">
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[white] p-[10px]">
              <p className="text-[12px] leading-[100%] tracking-[0%] uppercase text-[#707070]">
                Arrival and Airport Pickup Info
              </p>
              <ul className="text-[12px] font-normal leading-[20px] tracking-normal list-disc pl-[15px] mt-[10px] text-[#F38030]">
                {parkingPolicyPoints.map((point, i) => (
                  <li key={i} className="">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="important-information rounded-[4px] p-[15px] bg-[#EEEEEE] my-[30px]">
            <span className="flex gap-[6px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 32 32"
              >
                <path
                  fill="#F38030"
                  d="M16 2C8.3 2 2 8.3 2 16s6.3 14 14 14s14-6.3 14-14S23.7 2 16 2m-1.1 6h2.2v11h-2.2zM16 25c-.8 0-1.5-.7-1.5-1.5S15.2 22 16 22s1.5.7 1.5 1.5S16.8 25 16 25"
                />
              </svg>
              <p className="font-[500] text-[16px] leading-[100%] tracking-[0%]">
                Important Information
              </p>
            </span>
            <ul className="pl-[15px] list-disc font-[400] text-[12px] leading-[20px] tracking-[0%] mt-[10px]">
              <li>
                Parking Price shows the number of days charged for your parking
                stay.
              </li>
              <li>
                Parking Duration shows the number of calendar dates your vehicle
                will be parked.
              </li>
              <li>
                The billable period (Parking Price) may not always match the
                number of calendar dates parked (Parking Duration).
              </li>
            </ul>
            <p className="font-[400] text-[12px] leading-[20px] tracking-[0%]">
              This may occur when a parking lot charges based on a 24-hour
              parking period, or has offered a discount weekly rate.
            </p>
          </div>

          <div className="How-changes-affect-total  rounded-[4px] p-[15px] bg-[#EEEEEE]">
            <span className="flex gap-[6px] items-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M9.375 6.53906C8.595 6.7524 8.125 7.35156 8.125 7.91656C8.125 8.48156 8.595 9.08073 9.375 9.29323V6.53906ZM10.625 10.7066V13.4599C11.405 13.2474 11.875 12.6482 11.875 12.0832C11.875 11.5182 11.405 10.9191 10.625 10.7066Z"
                  fill="#F38030"
                />
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M18.3346 9.99935C18.3346 14.6018 14.6038 18.3327 10.0013 18.3327C5.3988 18.3327 1.66797 14.6018 1.66797 9.99935C1.66797 5.39685 5.3988 1.66602 10.0013 1.66602C14.6038 1.66602 18.3346 5.39685 18.3346 9.99935ZM10.0013 4.37435C10.1671 4.37435 10.326 4.4402 10.4432 4.55741C10.5605 4.67462 10.6263 4.83359 10.6263 4.99935V5.26351C11.9846 5.50685 13.1263 6.52768 13.1263 7.91601C13.1263 8.08177 13.0605 8.24075 12.9432 8.35796C12.826 8.47517 12.6671 8.54101 12.5013 8.54101C12.3355 8.54101 12.1766 8.47517 12.0594 8.35796C11.9421 8.24075 11.8763 8.08177 11.8763 7.91601C11.8763 7.35101 11.4063 6.75185 10.6263 6.53852V9.43018C11.9846 9.67351 13.1263 10.6943 13.1263 12.0827C13.1263 13.471 11.9846 14.4918 10.6263 14.7352V14.9993C10.6263 15.1651 10.5605 15.3241 10.4432 15.4413C10.326 15.5585 10.1671 15.6243 10.0013 15.6243C9.83554 15.6243 9.67657 15.5585 9.55936 15.4413C9.44215 15.3241 9.3763 15.1651 9.3763 14.9993V14.7352C8.01797 14.4918 6.8763 13.471 6.8763 12.0827C6.8763 11.9169 6.94215 11.7579 7.05936 11.6407C7.17657 11.5235 7.33554 11.4577 7.5013 11.4577C7.66706 11.4577 7.82603 11.5235 7.94324 11.6407C8.06045 11.7579 8.1263 11.9169 8.1263 12.0827C8.1263 12.6477 8.5963 13.2468 9.3763 13.4593V10.5685C8.01797 10.3252 6.8763 9.30435 6.8763 7.91601C6.8763 6.52768 8.01797 5.50685 9.3763 5.26351V4.99935C9.3763 4.83359 9.44215 4.67462 9.55936 4.55741C9.67657 4.4402 9.83554 4.37435 10.0013 4.37435Z"
                  fill="#F38030"
                />
              </svg>

              <p className="font-[500] text-[16px] leading-[100%] tracking-[0%]">
                How changes affect total
              </p>
            </span>
            <p className="font-normal text-[12px] leading-[20px] tracking-[0em] mt-[10px]">
              The amount due will be calculated at the rate above, based on the
              actual length of time your vehicle is parked. Because this is an
              exclusive rate, it cannot be combined with other coupons, offers,
              discounts, or promotions.
            </p>
          </div>
          <div className="cancellation rounded-[4px] p-[15px] bg-[#EEEEEE] my-[30px]">
            <span className="flex gap-[6px] items-center">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g opacity="0.1">
                  <path
                    d="M10.0013 1.45919C11.6907 1.45919 13.3421 1.96015 14.7468 2.89872C16.1515 3.83729 17.2463 5.17131 17.8928 6.7321C18.5393 8.29288 18.7084 10.0103 18.3788 11.6672C18.0493 13.3242 17.2357 14.8461 16.0412 16.0407C14.8466 17.2353 13.3246 18.0488 11.6677 18.3784C10.0108 18.708 8.29333 18.5388 6.73254 17.8923C5.17176 17.2458 3.83773 16.151 2.89916 14.7463C1.96059 13.3417 1.45963 11.6902 1.45963 10.0009C1.45188 8.87698 1.66752 7.76277 2.09403 6.72295C2.52055 5.68312 3.14943 4.73841 3.94414 3.9437C4.73886 3.14898 5.68357 2.5201 6.72339 2.09359C7.76322 1.66707 8.87743 1.45143 10.0013 1.45919ZM4.4263 14.7009L14.693 4.42585C13.2949 3.25867 11.5107 2.65693 9.6913 2.73901C7.87192 2.82109 6.14912 3.58105 4.86184 4.86937C3.57456 6.1577 2.816 7.88111 2.7354 9.70056C2.6548 11.52 3.25799 13.3037 4.4263 14.7009Z"
                    fill="#F38030"
                  />
                  <rect
                    x="10"
                    y="10"
                    width="10"
                    height="10"
                    rx="5"
                    fill="#EEEEEE"
                  />
                  <path
                    d="M12.5 17.5V16.3194L16.1667 12.6597C16.2222 12.6088 16.2836 12.5694 16.3508 12.5417C16.4181 12.5139 16.4886 12.5 16.5625 12.5C16.6366 12.5 16.7083 12.5139 16.7778 12.5417C16.8472 12.5694 16.9074 12.6111 16.9583 12.6667L17.3403 13.0556C17.3958 13.1065 17.4364 13.1667 17.4619 13.2361C17.4875 13.3056 17.5002 13.375 17.5 13.4444C17.5 13.5185 17.4873 13.5892 17.4619 13.6564C17.4366 13.7236 17.396 13.7849 17.3403 13.8403L13.6806 17.5H12.5ZM16.5556 13.8333L16.9444 13.4444L16.5556 13.0556L16.1667 13.4444L16.5556 13.8333Z"
                    fill="#F38030"
                  />
                </g>
              </svg>

              <p className="font-[500] text-[16px] leading-[100%] tracking-[0%]">
                Cancellation/change
              </p>
            </span>
            <p className="font-normal text-[12px] leading-[20px] tracking-[0em] mt-[10px]">
              You may cancel your reservation for a full refund (including the
              service fee) within the first 24 hours after your reservation was
              originally submitted. Reservations canceled after 24 hours will be
              not be refunded the service fee.
            </p>
            <span className="block my-[15px] bg-[white] p-[5px] font-normal text-[12px] leading-[20px] tracking-[0em]">
              Cancellations or modifications cannot be processed after the
              scheduled check-in time. Partial refunds are not issued for
              schedule changes or early returns.
            </span>
            <p className=" font-normal text-[12px] leading-[20px] tracking-[0em]">
              You can cancel your reservation directly from our Help page, or
              contact us
            </p>
          </div>
        </div>

        <div className="right md:max-w-[350px] max-w-[100%] w-full hidden md:block">
          <div className="bg-[#EEEEEE] p-[15px] rounded-[4px] flex flex-col ">
            <p className="font-normal text-[12px] leading-[100%] tracking-[0em] text-center lowercase text-[#F38030]">
              we have sent the receipt to your given Email address!
            </p>
            <hr className="my-[20px]" />
            <p className=" font-normal text-[12px] leading-[100%] tracking-[0em] uppercase text-[#707070]">
              Payment Summary
            </p>
            <div className="mt-[20px] flex flex-col gap-[10px]">
              <span className="flex justify-between">
                <span className="flex gap-[3px] items-center text-[12px] leading-[100%] tracking-[0%] font-[500] text-[#707070]">
                  Subtotal
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="13"
                    height="13"
                    viewBox="0 0 32 32"
                  >
                    <path
                      fill="#707070"
                      d="M16 2C8.3 2 2 8.3 2 16s6.3 14 14 14s14-6.3 14-14S23.7 2 16 2m-1.1 6h2.2v11h-2.2zM16 25c-.8 0-1.5-.7-1.5-1.5S15.2 22 16 22s1.5.7 1.5 1.5S16.8 25 16 25"
                    />
                  </svg>
                </span>
                <p className="text-[12px] leading-[100%] tracking-[0%] font-[500] text-[#707070]">
                  $61.92
                </p>
              </span>
              <span className="flex justify-between">
                <p className="text-[12px] leading-[100%] tracking-[0%] font-[500] text-[#707070]">
                  Discounts
                </p>
                <p className="text-[12px] leading-[100%] tracking-[0%] font-[500] text-[#707070]">
                  $61.92
                </p>
              </span>
              <span className="flex justify-between">
                <p className="text-[12px] leading-[100%] tracking-[0%] font-[500] text-[#707070]">
                  Points Redeemed
                </p>
                <p className="text-[12px] leading-[100%] tracking-[0%] font-[500] text-[#707070]">
                  $61.92
                </p>
              </span>
              <span className="flex justify-between">
                <p className="text-[12px] leading-[100%] tracking-[0%] font-[500] text-[#707070]">
                  Total
                </p>
                <p className="text-[12px] leading-[100%] tracking-[0%] font-[500] text-[#707070]">
                  $61.92
                </p>
              </span>
              <span className="flex justify-between text-[16px] leading-[100%] tracking-[0%] font-[500] text-[#2B2B2B]">
                <p className=" leading-[100%] tracking-[0%] font-[500] text-[#000000]">
                  Subtotal
                </p>
                <p className=" leading-[100%] tracking-[0%] font-[700] ">
                  $61.92
                </p>
              </span>
              <span className="flex justify-between">
                <p className="text-[12px] leading-[100%] tracking-[0%] font-[500] text-[#707070]">
                  Remaing
                </p>
                <p className="text-[12px] leading-[100%] tracking-[0%] font-[500] text-[#707070]">
                  $61.92
                </p>
              </span>
            </div>
            <button className="py-[13px] px-[10px] text-[14px] leading-[100%] tracking-[0%] font-[500] mt-[20px] bg-[#F38030] rounded-[4px] text-[white] ">
              Print Receipt
            </button>
          </div>
          <div className="mt-[20px] p-[15px] ">
            <span className=" gap-[4px] flex items-center text-[16px] leading-[100%] tracking-[0%] font-[500]">
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clip-path="url(#clip0_839_9698)">
                  <path
                    d="M7.50112 8.3325C7.28011 8.3325 7.06815 8.4203 6.91187 8.57658C6.75559 8.73286 6.66779 8.94482 6.66779 9.16584V12.4992H8.33446V9.99917H10.8345V12.0825L13.7511 9.16584L10.8345 6.24917V8.3325H7.50112ZM10.5903 1.16L18.8403 9.41C18.9965 9.56628 19.0843 9.7782 19.0843 9.99917C19.0843 10.2201 18.9965 10.4321 18.8403 10.5883L10.5903 18.8383C10.434 18.9946 10.2221 19.0823 10.0011 19.0823C9.78015 19.0823 9.56823 18.9946 9.41196 18.8383L1.16196 10.5883C1.00573 10.4321 0.917969 10.2201 0.917969 9.99917C0.917969 9.7782 1.00573 9.56628 1.16196 9.41L9.41196 1.16C9.56823 1.00378 9.78015 0.916016 10.0011 0.916016C10.2221 0.916016 10.434 1.00378 10.5903 1.16Z"
                    fill="#F38030"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_839_9698">
                    <rect width="20" height="20" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              Directions
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReservationComplete;
