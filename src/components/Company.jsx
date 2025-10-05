import React from "react";

const Company = ({ company }) => {
  return (
    <div className="bg-white dark:bg-gray-900 shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow duration-300 w-full sm:w-[48%] md:w-[30%] lg:w-[22%]">
      <h2 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">
        {company.companyName}
      </h2>
      <p className="text-gray-700 dark:text-gray-300 mb-2">
        <span className="font-semibold">Industry:</span> {company.industry}
      </p>
      <p className="text-gray-700 dark:text-gray-300">
        <span className="font-semibold">Location:</span> {company.location}
      </p>
    </div>
  );
};

export default Company;
