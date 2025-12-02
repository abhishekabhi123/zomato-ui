import React from "react";
import {
  BURGER_IMG_URL,
  CITIES_IMG_URL,
  LEAVES_IMG_URL,
  LEFT_SIDE_LINE,
  MOMOS_IMG_URL,
  ORDER_DELIVERED_IMG_URL,
  PIZZA_IMG_URL,
  RESTAURANT_IMG_URL,
  RIGHT_SIDE_LINE,
  TOMATO_IMG_URL,
} from "../utils/constans";

const OrderSection = () => {
  return (
    <div className="h-148 relative overflow-hidden">
      <div className="absolute left-0  -top-44 h-auto w-[70%] translate-x-[-70%]">
        <img src={LEFT_SIDE_LINE} alt="left line" className="h-auto w-full" />
      </div>

      <div className="absolute right-0  top-[-55%] h-auto w-[70%] translate-x-[65%] ">
        <img src={RIGHT_SIDE_LINE} alt="right line" className="h-auto w-full" />
      </div>

      <img
        src={BURGER_IMG_URL}
        alt="burger image "
        className="w-60  absolute left-52 top-10 "
      />
      <img
        src={MOMOS_IMG_URL}
        alt="momos image "
        className="w-60  h-52  absolute  right-52 -top-44 "
      />

      <img
        src={PIZZA_IMG_URL}
        alt="pizza image "
        className="w-60   absolute  right-36 top-40 "
      />

      <img
        src={TOMATO_IMG_URL}
        alt="tomato image "
        className="w-12   absolute  right-32 top-10 rotate-45"
      />

      <img
        src={LEAVES_IMG_URL}
        alt="leaves image "
        className="w-12 absolute  left-[30%] -top-44"
      />

      <div className="flex justify-center items-center m-auto text-center w-[30%] flex-col mt-56">
        <span className="text-carnation text-5xl font-medium leading-14">
          Better food for more people
        </span>
        <span className="text-comet text-xl mt-8 w-100">
          For over a decade , we've enabled our customers to discover new
          tastes, delivered right to your doorsteps.
        </span>
      </div>
      <div className="rounded-4xl bg-white shadow-2xl w-[53%] m-auto py-6 px-7 flex items-center mt-50">
        <div className="flex items-center  justify-center gap-3 flex-1 border-r border-gray-200 pr-5">
          <div className="flex flex-col">
            <span className="text-comet text-3xl font-bold">30,000+</span>
            <span className="text-raven text-lg">Resturants</span>
          </div>
          <img src={RESTAURANT_IMG_URL} alt="resturant" className="w-16 h-14" />
        </div>
        <div className="flex items-center  justify-center gap-3 flex-1 border-r border-gray-200 pr-5">
          <div className="flex flex-col">
            <span className="text-comet text-3xl font-bold">3 Billion</span>
            <span className="text-raven text-lg">Orders delivered</span>
          </div>
          <img
            src={ORDER_DELIVERED_IMG_URL}
            alt="resturant"
            className="w-16 h-14"
          />
        </div>

        <div className="flex items-center  justify-center gap-3 flex-1 border-r border-gray-200 pr-5">
          <div className="flex flex-col">
            <span className="text-comet text-3xl font-bold">800+</span>
            <span className="text-raven text-lg">Cities</span>
          </div>
          <img src={CITIES_IMG_URL} alt="resturant" className="w-16 h-14" />
        </div>
      </div>
    </div>
  );
};

export default OrderSection;
