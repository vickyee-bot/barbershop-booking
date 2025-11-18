import React, { useState } from "react";
import { useApp } from "../../contexts/AppContext";
import StatsCards from "./StatsCards";
import AppointmentsManager from "./AppointmentsManager";
import StaffManager from "./StaffManager";
import ServicesManager from "./ServicesManager";
import CustomersManager from "./CustomersManager";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { state } = useApp();
  const { appointments, staff, services, customers } = state;

  const stats = {
    totalAppointments: appointments.length,
    pendingAppointments: appointments.filter((apt) => apt.status === "pending")
      .length,
    activeStaff: staff.filter((s) => s.is_active).length,
    activeServices: services.filter((s) => s.is_active).length,
    totalCustomers: customers.length,
    todayAppointments: appointments.filter(
      (apt) =>
        new Date(apt.appointment_date).toDateString() ===
        new Date().toDateString()
    ).length,
  };

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <div className="space-y-6">
            <StatsCards stats={stats} />

            {/* Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent Appointments
                </h3>
                <div className="space-y-3">
                  {appointments.slice(0, 5).map((apt) => (
                    <div
                      key={apt.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                    >
                      <div className="flex-1">
                        <p className="font-medium text-sm">
                          {apt.customer?.first_name || "Customer"} -{" "}
                          {apt.service?.service_name}
                        </p>
                        <p className="text-xs text-gray-600">
                          {new Date(apt.appointment_date).toLocaleString()} with{" "}
                          {apt.staff?.first_name}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          apt.status === "approved"
                            ? "bg-green-100 text-green-800"
                            : apt.status === "pending"
                            ? "bg-yellow-100 text-yellow-800"
                            : apt.status === "completed"
                            ? "bg-blue-100 text-blue-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {apt.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Quick Actions
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setActiveTab("appointments")}
                    className="w-full text-left p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    📅 Manage Appointments
                  </button>
                  <button
                    onClick={() => setActiveTab("staff")}
                    className="w-full text-left p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    👨‍💼 Manage Staff
                  </button>
                  <button
                    onClick={() => setActiveTab("services")}
                    className="w-full text-left p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    ✂️ Manage Services
                  </button>
                  <button
                    onClick={() => setActiveTab("customers")}
                    className="w-full text-left p-3 border rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    👥 View Customers
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case "appointments":
        return <AppointmentsManager />;
      case "staff":
        return <StaffManager />;
      case "services":
        return <ServicesManager />;
      case "customers":
        return <CustomersManager />;
      default:
        return <div>Select a tab</div>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
      <p className="text-gray-600 mb-6">Manage your barbershop operations</p>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: "dashboard", name: "Dashboard", icon: "📊" },
            { id: "appointments", name: "Appointments", icon: "📅" },
            { id: "staff", name: "Staff Management", icon: "👨‍💼" },
            { id: "services", name: "Services", icon: "✂️" },
            { id: "customers", name: "Customers", icon: "👥" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                activeTab === tab.id
                  ? "border-blue-500 text-blue-600"
                  : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {renderContent()}
    </div>
  );
};

export default AdminDashboard;
