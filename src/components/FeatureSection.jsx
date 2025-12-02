import React from "react";
import {
  CALENDAR_IMG_URL,
  COLLECTIONS_IMG_URL,
  FOOD_ON_TRAIN_IMG_URL,
  GIFT_CARDS_IMG_URL,
  GOURMET_IMG_URL,
  HEALTHY_IMG_URL,
  OFFERS_IMG_URL,
  PARTY_IMG_URL,
  PHONE_IMG_URL,
  VEG_MODE_IMG_URL,
} from "../utils/constans";
import FeatureCard from "./FeatureCard";

const FeatureSection = () => {
  return (
    <div className="bg-linear-to-b from-chablis to-white h-120">
      <div className="relative flex justify-center flex-col items-center py-28 text-center">
        <span className="text-carnation  text-[48px] font-bold leading-tight">
          What's waiting for you <br /> on the App?
        </span>
        <span className="text-xl text-comet mt-5 font-extralight">
          Our app is packed with features that enable you to experience food{" "}
          <br /> delivery like never before.
        </span>

        <div className="relative">
          <img src={PHONE_IMG_URL} alt="phone" className="w-[18rem] mt-6" />
          <div className="absolute top-34 left-11 bg-white rounded-2xl flex flex-col items-center justify-center border border-athens-gray shadow-2xl px-4 py-2">
            <img
              src={CALENDAR_IMG_URL}
              alt="CALENDAR_IMG_URL"
              className="h-[90px] w-36"
            />
            <span>Schedule your orders</span>
          </div>
        </div>
        <FeatureCard
          imageUrl={VEG_MODE_IMG_URL}
          text="Veg Mode"
          className="bottom-72 left-94"
        />
        <FeatureCard
          imageUrl={HEALTHY_IMG_URL}
          text="Healthy"
          className="bottom-64 left-54"
        />
        <FeatureCard
          imageUrl={PARTY_IMG_URL}
          text="Plan a party"
          className="bottom-28 left-110"
        />
        <FeatureCard
          imageUrl={GIFT_CARDS_IMG_URL}
          text="Gift cards"
          className="bottom-19 left-67"
        />
        <FeatureCard
          imageUrl={GOURMET_IMG_URL}
          text="Gourmet"
          className="bottom-72 right-94"
        />
        <FeatureCard
          imageUrl={OFFERS_IMG_URL}
          text="Offers"
          className="bottom-64 right-54"
        />
        <FeatureCard
          imageUrl={FOOD_ON_TRAIN_IMG_URL}
          text="Food on train"
          className="bottom-28 right-110"
        />
        <FeatureCard
          imageUrl={COLLECTIONS_IMG_URL}
          text="Collections"
          className="bottom-19 right-67"
        />
      </div>
    </div>
  );
};

export default FeatureSection;
