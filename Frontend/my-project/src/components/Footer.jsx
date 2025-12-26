import React from "react";
import footerLogo from "../assets/images/footer-logo.png";
const Footer = () => {
  return (
    <footer className="bg-[#1C1C1C] pt-[50px] pb-[39px]">
      <div className="container ">
        <div className="w-full flex justify-between flex-col md:flex-row">
          <div className="left">
            <img
              src={footerLogo}
              className="w-[139px] h-[49px] filter brightness-0 invert"
              alt=""
            />
            <span className="font-normal text-[14px] leading-[14px] tracking-[0%] flex items-center text-white gap-[8px] mt-[50px]">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M6.62 10.79C8.06 13.62 10.38 15.93 13.21 17.38L15.41 15.18C15.68 14.91 16.08 14.82 16.43 14.94C17.55 15.31 18.76 15.51 20 15.51C20.55 15.51 21 15.96 21 16.51V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z"
                  fill="white"
                />
              </svg>
              +1 718-577-8200
            </span>
            <span className="font-normal text-[14px] leading-[14px] tracking-[0%] flex items-center text-white gap-[8px] my-[23px]">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M4 20C3.45 20 2.97933 19.8043 2.588 19.413C2.19667 19.0217 2.00067 18.5507 2 18V6C2 5.45 2.196 4.97933 2.588 4.588C2.98 4.19667 3.45067 4.00067 4 4H20C20.55 4 21.021 4.196 21.413 4.588C21.805 4.98 22.0007 5.45067 22 6V18C22 18.55 21.8043 19.021 21.413 19.413C21.0217 19.805 20.5507 20.0007 20 20H4ZM12 13L20 8V6L12 11L4 6V8L12 13Z"
                  fill="white"
                />
              </svg>
              support@parkndepart.com{" "}
            </span>
            <span className="font-normal text-[14px] leading-[14px] tracking-[0%] flex items-center text-white gap-[8px] my-[23px]">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 11.5C11.337 11.5 10.7011 11.2366 10.2322 10.7678C9.76339 10.2989 9.5 9.66304 9.5 9C9.5 8.33696 9.76339 7.70107 10.2322 7.23223C10.7011 6.76339 11.337 6.5 12 6.5C12.663 6.5 13.2989 6.76339 13.7678 7.23223C14.2366 7.70107 14.5 8.33696 14.5 9C14.5 9.3283 14.4353 9.65339 14.3097 9.95671C14.1841 10.26 13.9999 10.5356 13.7678 10.7678C13.5356 10.9999 13.26 11.1841 12.9567 11.3097C12.6534 11.4353 12.3283 11.5 12 11.5ZM12 2C10.1435 2 8.36301 2.7375 7.05025 4.05025C5.7375 5.36301 5 7.14348 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 7.14348 18.2625 5.36301 16.9497 4.05025C15.637 2.7375 13.8565 2 12 2Z"
                  fill="white"
                />
              </svg>
              60-20 30th Ave, woodside, NY 11377{" "}
            </span>
          </div>
          <div className="right">
            <h4 className="font-medium text-[16px] leading-[100%] tracking-[0%] text-[#F38030]">Operating Hours</h4>
            <table border="1" cellspacing="1" className="mt-[18px] text-white font-normal text-[12px] leading-[12px] tracking-[0%] uppercase">
 
  <tbody className="flex flex-col gap-[14px]">
    <tr>
      <td className="pr-[30px]">Monday</td>
      <td>9:00 AM - 5:00 PM</td>
    </tr>
    <tr>
      <td className="pr-[30px]">Tuesday</td>
      <td>10:00 AM - 4:00 PM</td>
    </tr>
    <tr>
      <td className="pr-[30px]">Wednesday</td>
      <td>11:00 AM - 6:00 PM</td>
    </tr>
    <tr>
      <td className="pr-[30px]">Thursday</td>
      <td>9:30 AM - 5:30 PM</td>
    </tr>
    <tr>
      <td className="pr-[30px]">Friday</td>
      <td>10:00 AM - 3:00 PM</td>
    </tr>
    <tr>
      <td className="pr-[30px]">Thursday</td>
      <td>9:30 AM - 5:30 PM</td>
    </tr>
    <tr>
      <td className="pr-[30px]">Friday</td>
      <td>10:00 AM - 3:00 PM</td>
    </tr>
  </tbody>
</table>
          </div>
        </div>
        <hr  className="mt-[25px]"/>
        <div className="flex flex-col md:flex-row justify-between underline text-white mt-[30px]">
            <ul className="flex gap-[30px]">
                <li>Contact Us</li>
                <li>Sign in</li>
                <li>Sign up</li>
            </ul>
            <ul className="flex gap-[30px]">
                <li>Privacy Policy</li>
                <li>Refund Policy</li>
                <li>Terms & Conditions</li>
            </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
