import React from "react";

const FeatureCard = ({ imageUrl, text, className }) => {
  return (
    <div
      className={`flex flex-col justify-center items-center absolute shadow-2xl border-athens-gray border bg-white rounded-2xl px-4 py-6 ${className}`}
    >
      <img src={imageUrl} alt="imageUrl" className="w-[111px] h-[69px]" />
      <span className="text-ebony-clay py-2">{text}</span>
    </div>
  );
};

export default FeatureCard;
