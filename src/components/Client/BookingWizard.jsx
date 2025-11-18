import React, { useState } from "react";
import { useApp } from "../../contexts/AppContext";
import ServiceSelection from "./ServiceSelection";
import BarberSelection from "./BarberSelection";
import TimeSelection from "./TimeSelection";
import Confirmation from "./Confirmation";

const BookingWizard = () => {
  const { state, dispatch } = useApp();
  const [currentStep, setCurrentStep] = useState("services");
  const [bookingData, setBookingData] = useState({
    service_id: null,
    staff_id: null,
    appointment_date: "",
    customer_info: {
      first_name: "",
      last_name: "",
      email: "",
      phone: "",
    },
  });

  const { services, staff } = state;

  // Only show active services and staff
  const activeServices = services.filter((service) => service.is_active);
  const activeStaff = staff.filter((barber) => barber.is_active);

  const handleServiceSelect = (service) => {
    setBookingData((prev) => ({ ...prev, service_id: service.id }));
    setCurrentStep("barbers");
  };

  const handleBarberSelect = (barber) => {
    setBookingData((prev) => ({ ...prev, staff_id: barber.id }));
    setCurrentStep("time");
  };

  const handleTimeSelect = (dateTime) => {
    setBookingData((prev) => ({ ...prev, appointment_date: dateTime }));
    setCurrentStep("confirmation");
  };

  const handleCustomerInfoChange = (field, value) => {
    setBookingData((prev) => ({
      ...prev,
      customer_info: { ...prev.customer_info, [field]: value },
    }));
  };

  const handleBookingSubmit = () => {
    const newAppointment = {
      id: Date.now(), // Temporary ID
      customer_id: null, // Will be set after customer creation
      staff_id: bookingData.staff_id,
      service_id: bookingData.service_id,
      appointment_date: bookingData.appointment_date,
      status: "pending",
      is_active: true,
      created_at: new Date().toISOString(),
      // Include related data for display
      service: services.find((s) => s.id === bookingData.service_id),
      staff: staff.find((s) => s.id === bookingData.staff_id),
      customer: bookingData.customer_info,
    };

    dispatch({ type: "ADD_APPOINTMENT", payload: newAppointment });

    // Show confirmation
    alert(
      "Booking Submitted Successfully! You will receive a confirmation once approved."
    );

    // Reset wizard
    setCurrentStep("services");
    setBookingData({
      service_id: null,
      staff_id: null,
      appointment_date: "",
      customer_info: { first_name: "", last_name: "", email: "", phone: "" },
    });
  };

  const goBack = () => {
    const steps = ["services", "barbers", "time", "confirmation"];
    const currentIndex = steps.indexOf(currentStep);
    if (currentIndex > 0) {
      setCurrentStep(steps[currentIndex - 1]);
    }
  };

  const getProgressPercentage = () => {
    const steps = ["services", "barbers", "time", "confirmation"];
    return ((steps.indexOf(currentStep) + 1) / steps.length) * 100;
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Modern Barbershop
          </h1>
          <p className="text-gray-600">
            Book your grooming service in seconds - No waiting in line
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Service</span>
            <span>Barber</span>
            <span>Time</span>
            <span>Confirm</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          {currentStep === "services" && (
            <ServiceSelection
              services={activeServices}
              onSelect={handleServiceSelect}
              selectedService={bookingData.service_id}
            />
          )}

          {currentStep === "barbers" && (
            <BarberSelection
              barbers={activeStaff}
              onSelect={handleBarberSelect}
              selectedBarber={bookingData.staff_id}
              onBack={goBack}
            />
          )}

          {currentStep === "time" && (
            <TimeSelection
              onSelect={handleTimeSelect}
              selectedTime={bookingData.appointment_date}
              onBack={goBack}
              duration={
                services.find((s) => s.id === bookingData.service_id)
                  ?.duration_minutes
              }
            />
          )}

          {currentStep === "confirmation" && (
            <Confirmation
              bookingData={bookingData}
              services={services}
              staff={staff}
              onCustomerInfoChange={handleCustomerInfoChange}
              onSubmit={handleBookingSubmit}
              onBack={goBack}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingWizard;
