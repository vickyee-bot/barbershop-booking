import React, { useState } from "react";
import { useApp } from "../../contexts/AppContext";

const AppointmentsManager = () => {
  const { state, dispatch } = useApp();
  const { appointments, staff, services, customers } = state;
  const [filter, setFilter] = useState("all");

  const filteredAppointments = appointments.filter((apt) => {
    if (filter === "all") return true;
    return apt.status === filter;
  });

  const updateAppointmentStatus = (appointmentId, newStatus) => {
    dispatch({
      type: "UPDATE_APPOINTMENT_STATUS",
      payload: { id: appointmentId, status: newStatus },
    });
  };

  const getAppointmentDetails = (apt) => {
    const service = services.find((s) => s.id === apt.service_id);
    const barber = staff.find((s) => s.id === apt.staff_id);
    const customer =
      customers.find((c) => c.id === apt.customer_id) || apt.customer;

    return { service, barber, customer };
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-900">
          Appointment Management
        </h2>
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2"
        >
          <option value="all">All Appointments</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer & Service
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Barber & Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAppointments.map((apt) => {
                const { service, barber, customer } =
                  getAppointmentDetails(apt);
                return (
                  <tr key={apt.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900">
                          {customer?.first_name} {customer?.last_name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {service?.service_name} - ${service?.price}
                        </div>
                        <div className="text-xs text-gray-500">
                          {customer?.phone}{" "}
                          {customer?.email && `• ${customer.email}`}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900">
                          {barber?.first_name} {barber?.last_name}
                        </div>
                        <div className="text-sm text-gray-600">
                          {new Date(apt.appointment_date).toLocaleDateString()}
                        </div>
                        <div className="text-sm text-gray-600">
                          {new Date(apt.appointment_date).toLocaleTimeString()}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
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
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      {apt.status === "pending" && (
                        <>
                          <button
                            onClick={() =>
                              updateAppointmentStatus(apt.id, "approved")
                            }
                            className="text-green-600 hover:text-green-900"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() =>
                              updateAppointmentStatus(apt.id, "cancelled")
                            }
                            className="text-red-600 hover:text-red-900"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {apt.status === "approved" && (
                        <>
                          <button
                            onClick={() =>
                              updateAppointmentStatus(apt.id, "completed")
                            }
                            className="text-blue-600 hover:text-blue-900"
                          >
                            Complete
                          </button>
                          <button
                            onClick={() =>
                              updateAppointmentStatus(apt.id, "cancelled")
                            }
                            className="text-red-600 hover:text-red-900"
                          >
                            Cancel
                          </button>
                        </>
                      )}
                      {(apt.status === "completed" ||
                        apt.status === "cancelled") && (
                        <span className="text-gray-500">No actions</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredAppointments.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No appointments found for the selected filter.
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentsManager;
