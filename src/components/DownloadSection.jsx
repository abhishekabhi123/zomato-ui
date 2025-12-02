import React from "react";
import {
  APP_STORE_URL,
  PHONE_IMG_URL,
  PLAY_STORE_URL,
  QR_CODE_IMG_URL,
} from "../utils/constans";

const DownloadSection = () => {
  return (
    <div className="bg-linear-to-b from-chablis to-white pt-24 flex justify-around items-center px-32">
      <div className="flex flex-col">
        <span className="text-4xl font-bold">Download the app now!</span>
        <span className="text-xl text-comet mt-6">
          Experience the seamless online ordering <br /> only on the Zomato app
        </span>
        <div className="flex mt-10 gap-4">
          <img src={PLAY_STORE_URL} alt="" className="w-60 cursor-pointer" />
          <img src={APP_STORE_URL} alt="" className="w-60 cursor-pointer" />
        </div>
      </div>
      <div className="relative">
        <img src={PHONE_IMG_URL} alt="PHONE_IMG_URL" className="w-100 mt-6" />
        <div className="absolute top-45 left-28 flex flex-col gap-4">
          <div className="text-comet text-center font-semibold">
            Scan the QR code to <br /> download the app
          </div>
          <img src={QR_CODE_IMG_URL} alt="QR_CODE_IMG_URL" className="w-45" />
        </div>
      </div>
    </div>
  );
};

export default DownloadSection;
