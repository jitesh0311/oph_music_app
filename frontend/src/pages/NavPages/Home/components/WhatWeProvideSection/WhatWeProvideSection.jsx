import React from "react";
import provideImg1 from "/assets/images/provide1.png";
import provideImg2 from "/assets/images/provide2.png";
import provideImg3 from "/assets/images/provide3.png";
import provideImg4 from "/assets/images/provide4.png";
import whatWePro from "../../../../../../public/assets/images/oph-community-platform-overview.webp";
import Struggle from "../../../../../../public/assets/images/struggle2.png";

const WhatWeProvide = () => {
  const features = [
    "Search & Connect",
    "Find Your Next Collaboration",
    "Connect Directly. 0 middlemen",
    "Put Your Story & Work in One Place",
    "100% rights. 100% revenue",
    "Get Found Across India",
    "Events – Half of Cost",
    "Compete Events. Get Rewarded.",
    "Participate From Anywhere",
    "Turn Your Talent Into Opportunities",
    "Be Discovered Beyond Your Circle",
  ];

  return (
    <div className="bg-black relative text-white h-full px-[16px] py-[12px] lg:pt-10 lg:ps-8">
      <img
        src={Struggle}
        className="absolute sm:w-[100vh] -rotate-12 sm:right-[-57px]"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div className="lg:container lg:mx-auto pb-10 grid grid-cols-1 lg:pb-16 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-6 mt-8 lg:text-left text-center">
          <h2 className="text-4xl lg:text-5xl font-bold uppercase">
            A Home Built Around{" "}
            <span className="lg:text-[#5DC9DE]">What Artists Actually Need.</span>
          </h2>
          <p className="text-gray-400">
            Every Artist’s Needs are Different. Choose the Path that fits you.
            We have built the Community around what actually helps you{" "}
            <strong>Create, Connect, Grow, and Earn</strong> — without providing
            you things you’ll never have a use for.
          </p>
          {/* <p className="text-gray-400">
          OPH Community is a unified platform that relieves artists of the burden of juggling multiple services. We empowers artists by providing them with essential tools, 
          exposure, and opportunities, ensuring their growth and success without unnecessary obstacles.
          </p> */}
          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center space-x-2">
                <span className="w-2 h-2 bg-[#5DC9DE] rounded-full"></span>
                <h3>{feature}</h3>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Image Grid - Desktop */}
        <img
          className="object-contain z-30 hidden lg:block w-full h-auto max-h-[650px] mx-auto rounded-2xl"
          src={whatWePro}
          alt="Free Music Distribution"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Mobile Image - Below Content */}
      <div className="lg:hidden mt-6 flex justify-center">
        <img
          className="object-contain w-full max-w-[500px] h-auto rounded-2xl"
          src={whatWePro}
          alt="Free Music Distribution"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
};

export default WhatWeProvide;
