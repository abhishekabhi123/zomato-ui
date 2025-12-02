import React from "react";

const Footer = () => {
  return (
    <div className="bg-black px-28 p-20 text-white flex flex-col justify-between  ">
      <span className="font-bold text-4xl">Zomato</span>
      <span className="hover:cursor-pointer mt-8">Visit help center</span>
      <div className="flex justify-between mt-8">
        <div className="flex flex-col cursor-pointer">
          <span className="text-xl font-bold">Company</span>
          <span>About us</span>
          <span>Our offerings</span>
          <span>Newsroom</span>
          <span>Investors</span>
        </div>

        <div className="flex flex-col cursor-pointer">
          <span className="text-xl font-bold">Quick links</span>
          <span>Home </span>
          <span>Shop</span>
          <span>Bestsellers</span>
          <span>Deals</span>
        </div>

        <div className="flex flex-col cursor-pointer">
          <span className="text-xl font-bold">Customer support</span>
          <span>FAQs</span>
          <span>Shipping and deliveries</span>
          <span>Returns and refunds</span>
          <span>Privacy policy</span>
        </div>

        <div className="flex flex-col cursor-pointer">
          <span className="text-xl font-bold">Follow us</span>
          <span>Instagram</span>
          <span>Facebook</span>
          <span>Twitter / X</span>
          <span>LinkedIn</span>
        </div>
      </div>
      <span className="text-comet py-4">&copy; Zomato 2025 Inc.</span>
    </div>
  );
};

export default Footer;
