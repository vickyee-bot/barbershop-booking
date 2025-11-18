import React from "react";

const BarberSelection = ({ barbers, onSelect, selectedBarber, onBack }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Select Your Barber
      </h2>
      <div className="space-y-4">
        {barbers.map((barber) => (
          <button
            key={barber.id}
            onClick={() => onSelect(barber)}
            className={`w-full p-6 border-2 rounded-xl text-left transition-all ${
              selectedBarber === barber.id
                ? "border-blue-500 bg-blue-50 shadow-md"
                : "border-gray-200 hover:border-blue-300 hover:bg-blue-25"
            }`}
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 font-semibold">
                  {barber.first_name[0]}
                  {barber.last_name[0]}
                </span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">
                  {barber.first_name} {barber.last_name}
                </h3>
                <p className="text-gray-600 text-sm">{barber.specialization}</p>
                <p className="text-gray-500 text-xs mt-1">
                  Contact: {barber.phone}
                </p>
              </div>
              <div
                className={`w-3 h-3 rounded-full ${
                  barber.is_active ? "bg-green-500" : "bg-gray-400"
                }`}
              ></div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Back to Services
        </button>
        <div></div>
      </div>
    </div>
  );
};

export default BarberSelection;
