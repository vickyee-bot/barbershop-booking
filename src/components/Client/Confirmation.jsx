import React from "react";

const Confirmation = ({
  bookingData,
  services,
  staff,
  onCustomerInfoChange,
  onSubmit,
  onBack,
}) => {
  const selectedService = services.find((s) => s.id === bookingData.service_id);
  const selectedBarber = staff.find((s) => s.id === bookingData.staff_id);

  const isFormValid = () => {
    return (
      bookingData.customer_info.first_name.trim() &&
      bookingData.customer_info.phone.trim()
    );
  };

  const formatAppointmentDate = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      time: date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
  };

  const appointmentTime = bookingData.appointment_date
    ? formatAppointmentDate(bookingData.appointment_date)
    : null;

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Confirm Your Booking
      </h2>

      {/* Booking Summary */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
        <h3 className="font-semibold text-gray-900 mb-4 text-lg">
          Booking Summary
        </h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Service:</span>
            <span className="font-medium text-gray-900">
              {selectedService?.service_name}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Barber:</span>
            <span className="font-medium text-gray-900">
              {selectedBarber?.first_name} {selectedBarber?.last_name}
            </span>
          </div>
          {appointmentTime && (
            <>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Date:</span>
                <span className="font-medium text-gray-900">
                  {appointmentTime.date}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Time:</span>
                <span className="font-medium text-gray-900">
                  {appointmentTime.time}
                </span>
              </div>
            </>
          )}
          <div className="flex justify-between items-center border-t pt-3">
            <span className="text-gray-600 font-semibold">Total:</span>
            <span className="font-bold text-xl text-blue-600">
              ${selectedService?.price}
            </span>
          </div>
        </div>
      </div>

      {/* Customer Information Form */}
      <div className="space-y-4">
        <h3 className="font-semibold text-gray-900 text-lg">
          Your Information
        </h3>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              First Name *
            </label>
            <input
              type="text"
              required
              value={bookingData.customer_info.first_name}
              onChange={(e) =>
                onCustomerInfoChange("first_name", e.target.value)
              }
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="John"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Last Name *
            </label>
            <input
              type="text"
              required
              value={bookingData.customer_info.last_name}
              onChange={(e) =>
                onCustomerInfoChange("last_name", e.target.value)
              }
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Doe"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={bookingData.customer_info.phone}
            onChange={(e) => onCustomerInfoChange("phone", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address (Optional)
          </label>
          <input
            type="email"
            value={bookingData.customer_info.email}
            onChange={(e) => onCustomerInfoChange("email", e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="john.doe@example.com"
          />
          <p className="text-xs text-gray-500 mt-1">
            We'll send booking confirmation and reminders to this email
          </p>
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-start space-x-3">
          <div className="flex items-center h-5">
            <input
              id="terms"
              type="checkbox"
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              required
            />
          </div>
          <label htmlFor="terms" className="text-sm text-gray-600">
            I agree to the terms and conditions and understand that my
            appointment needs to be confirmed by the barbershop. I'll receive a
            confirmation message once approved.
          </label>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Back to Time Selection
        </button>
        <button
          onClick={onSubmit}
          disabled={!isFormValid()}
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          Confirm & Book Appointment
        </button>
      </div>
    </div>
  );
};

export default Confirmation;
