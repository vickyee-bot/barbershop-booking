import React from "react";

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: "Today's Appointments",
      value: stats.todayAppointments,
      color: "blue",
      icon: "📅",
      description: "Scheduled for today",
    },
    {
      title: "Pending Approval",
      value: stats.pendingAppointments,
      color: "yellow",
      icon: "⏳",
      description: "Awaiting confirmation",
    },
    {
      title: "Active Staff",
      value: stats.activeStaff,
      color: "green",
      icon: "👨‍💼",
      description: "Available barbers",
    },
    {
      title: "Active Services",
      value: stats.activeServices,
      color: "purple",
      icon: "✂️",
      description: "Offered services",
    },
    {
      title: "Total Customers",
      value: stats.totalCustomers,
      color: "indigo",
      icon: "👥",
      description: "Registered customers",
    },
    {
      title: "Total Bookings",
      value: stats.totalAppointments,
      color: "pink",
      icon: "📊",
      description: "All-time appointments",
    },
  ];

  const colorClasses = {
    blue: "bg-blue-50 border-blue-200 text-blue-600",
    yellow: "bg-yellow-50 border-yellow-200 text-yellow-600",
    green: "bg-green-50 border-green-200 text-green-600",
    purple: "bg-purple-50 border-purple-200 text-purple-600",
    indigo: "bg-indigo-50 border-indigo-200 text-indigo-600",
    pink: "bg-pink-50 border-pink-200 text-pink-600",
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className={`bg-white rounded-lg shadow-sm border p-6 ${
            colorClasses[card.color]
          } border-l-4`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 mb-1">
                {card.title}
              </p>
              <p className="text-3xl font-bold">{card.value}</p>
              <p className="text-xs text-gray-500 mt-1">{card.description}</p>
            </div>
            <div className="text-3xl">{card.icon}</div>
          </div>

          {/* Progress bar for today's appointments */}
          {card.title === "Today's Appointments" && (
            <div className="mt-4">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Capacity</span>
                <span>{card.value}/20</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(card.value / 20) * 100}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
