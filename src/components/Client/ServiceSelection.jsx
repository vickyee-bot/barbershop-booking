import React from "react";

const ServiceSelection = ({ services, onSelect, selectedService }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Choose Your Service
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => onSelect(service)}
            className={`p-6 border-2 rounded-xl text-left transition-all ${
              selectedService === service.id
                ? "border-blue-500 bg-blue-50 shadow-md"
                : "border-gray-200 hover:border-blue-300 hover:bg-blue-25"
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-gray-900 text-lg">
                {service.service_name}
              </h3>
              <span className="text-lg font-bold text-blue-600">
                ${service.price}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-3">{service.description}</p>
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>{service.duration_minutes} minutes</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                Available
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ServiceSelection;
