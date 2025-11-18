// Format currency
export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
};

// Format date
export const formatDate = (dateString, options = {}) => {
  const defaultOptions = {
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return new Date(dateString).toLocaleDateString("en-US", {
    ...defaultOptions,
    ...options,
  });
};

// Format time
export const formatTime = (dateString) => {
  return new Date(dateString).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Format date and time
export const formatDateTime = (dateString) => {
  return `${formatDate(dateString)} at ${formatTime(dateString)}`;
};

// Generate time slots for a given duration
export const generateTimeSlots = (
  startHour = 9,
  endHour = 17,
  interval = 30
) => {
  const slots = [];
  for (let hour = startHour; hour < endHour; hour++) {
    for (let minute = 0; minute < 60; minute += interval) {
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
        value: timeString,
        display: displayTime,
      });
    }
  }
  return slots;
};

// Calculate end time based on start time and duration
export const calculateEndTime = (startTime, durationMinutes) => {
  const start = new Date(startTime);
  const end = new Date(start.getTime() + durationMinutes * 60000);
  return end;
};

// Validate email
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validate phone number (basic North American format)
export const isValidPhone = (phone) => {
  const phoneRegex =
    /^\+?1?[-.\s]?\(?[0-9]{3}\)?[-.\s]?[0-9]{3}[-.\s]?[0-9]{4}$/;
  return phoneRegex.test(phone.replace(/\s/g, ""));
};

// Debounce function
export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};

// Get initial from name
export const getInitials = (firstName, lastName) => {
  return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
};

// Group appointments by date
export const groupAppointmentsByDate = (appointments) => {
  const grouped = {};
  appointments.forEach((apt) => {
    const date = apt.appointment_date.split("T")[0];
    if (!grouped[date]) {
      grouped[date] = [];
    }
    grouped[date].push(apt);
  });
  return grouped;
};

// Calculate statistics from appointments
export const calculateAppointmentStats = (appointments) => {
  const total = appointments.length;
  const pending = appointments.filter((apt) => apt.status === "pending").length;
  const approved = appointments.filter(
    (apt) => apt.status === "approved"
  ).length;
  const completed = appointments.filter(
    (apt) => apt.status === "completed"
  ).length;
  const cancelled = appointments.filter(
    (apt) => apt.status === "cancelled"
  ).length;

  return {
    total,
    pending,
    approved,
    completed,
    cancelled,
    completionRate: total > 0 ? (completed / total) * 100 : 0,
  };
};
