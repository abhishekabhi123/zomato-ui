import React from "react";
import {
  FREE_DELIVERY_IMG_URL,
  GOLD_IMG_URL,
  GOLD_STAR_IMG_URL,
  SCOTTER_IMG_URL,
} from "../utils/constans";
import FeatureBadge from "./FeatureBadge";

const GoldSection = () => {
  return (
    <div className="bg-black relative py-60 px-20 flex flex-col justify-center items-center mt-80 text-white">
      <img
        src={GOLD_IMG_URL}
        alt="GoldSection"
        className="w-[306px]  h-[134px]"
      />
      <div className="mt-6 text-xl flex text-center flex-col font-normal bg-linear-to-r from-[#8c6115] via-[#e9c789] to-[#996f25] bg-clip-text text-transparent">
        <span>India's Top Savings</span>
        <span>Program for food lovers</span>
      </div>
      <div className="mt-5 bg-linear-to-r from-[#8c6115] via-[#e9c789] to-[#996f25] text-transparent bg-clip-text">
        <span className="text-5xl">&#9733; </span>
        <span className="mt-2 text-4xl">Gold Benefits </span>
        <span className="text-5xl">&#9733;</span>
      </div>
      <div className="mt-10 flex gap-5">
        <FeatureBadge
          imgURl={FREE_DELIVERY_IMG_URL}
          primary="Free delivery"
          secondary="At all restaurants within 7 km"
        />
        <FeatureBadge
          imgURl={SCOTTER_IMG_URL}
          primary="Up to 30% off"
          secondary="At 20,000+ restaurants"
        />
      </div>
      <img
        src={GOLD_STAR_IMG_URL}
        alt="star"
        className="absolute  top-0 left-0 w-50"
      />
      <img
        src={GOLD_STAR_IMG_URL}
        alt="star"
        className="absolute  top-0 right-3 w-50"
      />
    </div>
  );
};

export default GoldSection;
