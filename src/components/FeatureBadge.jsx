import React from "react";

const FeatureBadge = ({ imgURl, primary, secondary }) => {
  return (
    <div className="flex justify-center items-center gap-4">
      <img src={imgURl} alt={primary} className="w-11" />
      <div className="flex flex-col justify-start ">
        <span className="text-white font-normal text-2xl">{primary}</span>
        <span className="bg-linear-to-r from-[#8c6115] via-[#e9c789] to-[#996f25] text-transparent bg-clip-text">
          {secondary}
        </span>
      </div>
    </div>
  );
};

export default FeatureBadge;
