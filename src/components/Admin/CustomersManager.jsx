import React, { useState } from "react";
import { useApp } from "../../contexts/AppContext";

const CustomersManager = () => {
  const { state } = useApp();
  const { customers, appointments, services, staff } = state;
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCustomers = customers.filter((customer) => {
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && customer.is_active) ||
      (filter === "inactive" && !customer.is_active);

    const matchesSearch =
      customer.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone?.includes(searchTerm);

    return matchesFilter && matchesSearch;
  });

  const getCustomerStats = (customerId) => {
    const customerAppointments = appointments.filter(
      (apt) => apt.customer_id === customerId
    );
    const totalAppointments = customerAppointments.length;
    const completedAppointments = customerAppointments.filter(
      (apt) => apt.status === "completed"
    ).length;
    const totalSpent = customerAppointments
      .filter((apt) => apt.status === "completed")
      .reduce((total, apt) => {
        const service = services.find((s) => s.id === apt.service_id);
        return total + (service?.price || 0);
      }, 0);

    return { totalAppointments, completedAppointments, totalSpent };
  };

  const getRecentAppointments = (customerId) => {
    return appointments
      .filter((apt) => apt.customer_id === customerId)
      .sort(
        (a, b) => new Date(b.appointment_date) - new Date(a.appointment_date)
      )
      .slice(0, 3);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Customer Management
        </h2>
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search customers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Customers</option>
            <option value="active">Active Only</option>
            <option value="inactive">Inactive Only</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filteredCustomers.map((customer) => {
          const stats = getCustomerStats(customer.id);
          const recentAppointments = getRecentAppointments(customer.id);

          return (
            <div
              key={customer.id}
              className="bg-white rounded-lg shadow-sm border p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {customer.first_name} {customer.last_name}
                  </h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                    {customer.phone && <span>📞 {customer.phone}</span>}
                    {customer.email && <span>✉️ {customer.email}</span>}
                  </div>
                </div>
                <span
                  className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${
                    customer.is_active
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {customer.is_active ? "Active" : "Inactive"}
                </span>
              </div>

              {/* Customer Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4 text-center">
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-blue-600">
                    {stats.totalAppointments}
                  </div>
                  <div className="text-sm text-gray-600">Total Bookings</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-green-600">
                    {stats.completedAppointments}
                  </div>
                  <div className="text-sm text-gray-600">Completed</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <div className="text-2xl font-bold text-purple-600">
                    ${stats.totalSpent}
                  </div>
                  <div className="text-sm text-gray-600">Total Spent</div>
                </div>
              </div>

              {/* Recent Appointments */}
              {recentAppointments.length > 0 && (
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">
                    Recent Appointments
                  </h4>
                  <div className="space-y-2">
                    {recentAppointments.map((apt) => {
                      const service = services.find(
                        (s) => s.id === apt.service_id
                      );
                      const barber = staff.find((s) => s.id === apt.staff_id);
                      return (
                        <div
                          key={apt.id}
                          className="flex justify-between items-center text-sm p-2 bg-gray-50 rounded"
                        >
                          <div>
                            <span className="font-medium">
                              {service?.service_name}
                            </span>
                            <span className="text-gray-600 ml-2">
                              with {barber?.first_name}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className="text-gray-600">
                              {new Date(
                                apt.appointment_date
                              ).toLocaleDateString()}
                            </span>
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${
                                apt.status === "completed"
                                  ? "bg-green-100 text-green-800"
                                  : apt.status === "approved"
                                  ? "bg-blue-100 text-blue-800"
                                  : apt.status === "pending"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {apt.status}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {recentAppointments.length === 0 && (
                <p className="text-gray-500 text-sm">No appointment history</p>
              )}
            </div>
          );
        })}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">👥</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No customers found
          </h3>
          <p className="text-gray-500">
            {searchTerm
              ? "Try adjusting your search terms"
              : "No customers match the selected filter"}
          </p>
        </div>
      )}
    </div>
  );
};

export default CustomersManager;
