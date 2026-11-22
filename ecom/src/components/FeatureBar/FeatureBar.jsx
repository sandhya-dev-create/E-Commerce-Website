import React from "react";
import { MdOutlineLocalShipping } from "react-icons/md";
import { RiShieldLine } from "react-icons/ri";
import { RiRefreshLine } from "react-icons/ri";
import { RxLightningBolt } from "react-icons/rx";

const features = [
  {
    id: 1,
    icon: <MdOutlineLocalShipping />,
    title: "Free Shipping",
    desc: "On orders over $50",
  },
  {
    id: 2,
    icon: <RiShieldLine />,
    title: "Secure Payment",
    desc: "256-bit encryption",
  },
  {
    id: 3,
    icon: <RiRefreshLine />,
    title: "Easy Returns",
    desc: "15-day return policy",
  },
  {
    id: 4,
    icon: <RxLightningBolt />,
    title: "Fast Delivery",
    desc: "2-3 business days",
  },
];

const FeatureBar = () => {
  return <div className="flex justify-evenly  shadow-[0_0_10px_rgba(0,0,0,0.08)] bg-white mt-6 py-5 border-t border-b border-gray-100">
    {features.map((feature) => (
      <div key={feature.id} className="flex items-center gap-3">

        {/* Icon */}
        <div className="w-10 h-10 text-[#6F72F2] bg-[#E6E7F9] rounded-xl flex items-center justify-center">
          <span className="text-xl">{feature.icon}</span>
        </div>
        {/* Text */}
        <div>
          <h3 className="font-semibold text-gray-600">{feature.title}</h3>
          <p className="text-sm text-gray-400">{feature.desc} </p>
        </div>
      </div>
    ))}
  </div>
};

export default FeatureBar;
