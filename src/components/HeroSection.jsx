import React from "react";
import { APP_STORE_URL, PLAY_STORE_URL, VIDEO_URL } from "../utils/constans";
import zomatoLogo from "../assets/zomato.png";
import arrowIcon from "../assets/double-arrow.svg";

const HeroSection = () => {
  return (
    <div className="w-screen h-screen relative">
      <video
        src={VIDEO_URL}
        autoPlay
        loop
        muted
        className="absolute inset-0 -z-10 h-full  object-cover"
      />
      <div className="-z-10 absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent"></div>
      <div className="flex flex-col items-center justify-center pt-90 h-full">
        <img src={zomatoLogo} alt="logo" className="w-52" />
        <div className="mb-5 mt-8 px-5 text-5xl font-semibold text-white  text-center">
          India's #1 <br /> food delivery app
        </div>
        <span className="text-2xl font-bold px-5 text-white text-center">
          Experience fast and easy online ordering <br /> on the Zomato app
        </span>
        <div className="flex justify-center items-center gap-6 mt-40">
          <img
            src={PLAY_STORE_URL}
            alt="play store"
            className="h-15 hover:cursor-pointer"
          />
          <img
            src={APP_STORE_URL}
            alt="app store"
            className="h-15 hover:cursor-pointer"
          />
        </div>
        <div className="flex gap-2 mt-8 items-center justify-center ">
          <span className="text-sm font-bold text-white">Scroll down</span>
          <img src={arrowIcon} alt="arrow icon" className="animate-bounce" />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
