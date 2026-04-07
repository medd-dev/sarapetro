import React from "react";

const ServicesPageCard3 = ({step, title, description}) => {
  return (
    <div className="relative text-center">
      <div className="mb-6 flex justify-center">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-full blur-lg opacity-50"></div>
          <div className="relative w-20 h-20 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center shadow-xl">
            <span className="text-white font-bold text-2xl">{step}</span>
          </div>
        </div>
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>

      {/* Connector Line */}
      {/* {index < 3 && (
        <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-orange-300 to-red-300"></div>
      )} */}
    </div>
  );
};

export default ServicesPageCard3;
