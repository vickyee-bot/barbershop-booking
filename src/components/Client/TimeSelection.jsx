import React, { useState, useEffect } from "react";

const TimeSelection = ({ onSelect, selectedTime, onBack, duration = 30 }) => {
  const [selectedDate, setSelectedDate] = useState("");
  const [availableSlots, setAvailableSlots] = useState([]);

  // Generate next 14 days for date selection
  const generateDateOptions = () => {
    const dates = [];
    const today = new Date();

    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      // Skip Sundays (assuming barbershop is closed)
      if (date.getDay() !== 0) {
        dates.push({
          value: date.toISOString().split("T")[0],
          label: date.toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          }),
          isToday: i === 0,
        });
      }
    }
    return dates;
  };

  // Generate time slots based on selected date and service duration
  const generateTimeSlots = (date) => {
    if (!date) return [];

    const slots = [];
    const startHour = 9; // 9 AM
    const endHour = 17; // 5 PM
    const interval = 30; // 30-minute intervals

    for (let hour = startHour; hour < endHour; hour++) {
      for (let minute = 0; minute < 60; minute += interval) {
        // Create time string in 12-hour format
        const timeString = `${hour.toString().padStart(2, "0")}:${minute
          .toString()
          .padStart(2, "0")}`;
        const displayTime = new Date(
          `2000-01-01T${timeString}`
        ).toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        });

        slots.push({
          value: `${date}T${timeString}`,
          display: displayTime,
          available: Math.random() > 0.2, // Mock availability - 80% available
        });
      }
    }
    return slots;
  };

  useEffect(() => {
    if (selectedDate) {
      setAvailableSlots(generateTimeSlots(selectedDate));
    }
  }, [selectedDate, duration]);

  const handleDateSelect = (date) => {
    setSelectedDate(date);
  };

  const handleTimeSelect = (timeSlot) => {
    if (timeSlot.available) {
      onSelect(timeSlot.value);
    }
  };

  const dateOptions = generateDateOptions();

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        Select Date & Time
      </h2>

      {/* Date Selection */}
      <div className="mb-8">
        <h3 className="font-semibold text-gray-900 mb-4">Choose a Date</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
          {dateOptions.map((dateOption) => (
            <button
              key={dateOption.value}
              onClick={() => handleDateSelect(dateOption.value)}
              className={`p-3 border rounded-lg text-center transition-colors ${
                selectedDate === dateOption.value
                  ? "border-blue-500 bg-blue-50 text-blue-700 shadow-sm"
                  : "border-gray-200 hover:border-blue-300 hover:bg-blue-25"
              } ${dateOption.isToday ? "border-2 border-green-500" : ""}`}
            >
              <div className="text-sm font-medium">
                {dateOption.label.split(" ")[0]}
              </div>
              <div className="text-xs text-gray-600">
                {dateOption.label.split(" ").slice(1).join(" ")}
              </div>
              {dateOption.isToday && (
                <div className="text-xs text-green-600 font-medium mt-1">
                  Today
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Time Selection */}
      {selectedDate && (
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">
            Available Time Slots for{" "}
            {new Date(selectedDate).toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 max-h-96 overflow-y-auto p-2">
            {availableSlots.map((slot) => (
              <button
                key={slot.value}
                onClick={() => handleTimeSelect(slot)}
                disabled={!slot.available}
                className={`p-3 border rounded-lg text-center transition-colors ${
                  selectedTime === slot.value
                    ? "border-blue-500 bg-blue-50 text-blue-700 shadow-md"
                    : slot.available
                    ? "border-gray-200 hover:border-blue-300 hover:bg-blue-25 text-gray-700"
                    : "border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed"
                }`}
              >
                <div className="text-sm font-medium">{slot.display}</div>
                {!slot.available && (
                  <div className="text-xs text-red-500 mt-1">Booked</div>
                )}
              </button>
            ))}
          </div>

          {availableSlots.filter((slot) => slot.available).length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">😔</div>
              <p>No available slots for this date.</p>
              <p className="text-sm">Please select a different date.</p>
            </div>
          )}
        </div>
      )}

      {!selectedDate && (
        <div className="text-center py-12 text-gray-500">
          <div className="text-4xl mb-4">📅</div>
          <p>Please select a date to see available time slots</p>
        </div>
      )}

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          Back to Barber Selection
        </button>
        {selectedTime && (
          <div className="text-sm text-gray-600 flex items-center">
            Selected: {new Date(selectedTime).toLocaleString()}
          </div>
        )}
      </div>
    </div>
  );
};

export default TimeSelection;
