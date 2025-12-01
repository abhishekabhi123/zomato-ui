import React from "react";
import { LEFT_SIDE_LINE, RIGHT_SIDE_LINE } from "../utils/constans";

const OrderSection = () => {
  return (
    <div className="h-148 relative">
      <div>
        <img src={LEFT_SIDE_LINE} alt="" />
      </div>
      <div>
        <img src={RIGHT_SIDE_LINE} alt="" />
      </div>
    </div>
  );
};

export default OrderSection;
