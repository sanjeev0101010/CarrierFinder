import React from "react";
import BannerImage from "../assets/Images/handshakegirl.png"
import { FaArrowRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const GraduateBanner = () => {
  navigation =useNavigate()
  return (
    <section className="bg-yellow-400 py-12 my-12 mx-auto rounded-2xl lg:mx-20">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row items-center justify-between gap-8 px-4">

        {/* Banner Image */}
        <div className="w-full lg:w-[650px]">
          <img
            src={BannerImage}
            alt="Professional woman shaking hands"
            className="w-full h-auto shadow-[0_8px_24px_rgba(0,0,0,0.1)] rounded-lg"
          />
        </div>

        {/* Banner Content */}
        <div className="w-full lg:w-[600px] flex flex-col items-center lg:items-start gap-6">
          <h2 className="text-2xl md:text-3xl font-bold text-[#005288] text-center lg:text-left mb-6 leading-snug">
            New graduate? Explore real opportunities with us.
          </h2>

          {/* Buttons */}
         <div className="flex flex-col gap-3 w-full">
  {[
    { id: 0, text: "Find out about CareerFinders", link: "/About-us" },
    { id: 1, text: "Create job CareerFinders", link: "/Login" },
    { id: 2, text: "Find out pricing CareerFinders", link: "/About-us/Pricing" }
  ].map((item) => (
    <button
      key={item.id}
      className="flex items-center gap-3 justify-between bg-white w-full p-4 rounded-lg shadow-[0_2px_8px_rgba(0,0,0,0.1)] transition-transform duration-300 hover:translate-x-1 hover:shadow-[0_4px_16px_rgba(0,0,0,0.15)] hover:bg-gray-100"
      onClick={() => navigation(item.link)}
    >
      <span className="text-[#005288] font-semibold text-lg">
        {item.text}
      </span>
      <div className="bg-[#005288] hover:bg-white hover:text-black hover:border-1 text-white w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0">
        <FaArrowRight className="text-[1rem]" />
      </div>
    </button>
  ))}
</div>

        </div>
      </div>
    </section>
  );
};

export default GraduateBanner;
