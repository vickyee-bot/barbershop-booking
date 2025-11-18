import React, { createContext, useContext, useReducer } from "react";

const AppContext = createContext();

const initialState = {
  user: null,
  currentView: "client",
  appointments: [],
  staff: [],
  services: [],
  customers: [],
  loading: false,
};

// Mock initial data matching database schema
const mockData = {
  staff: [
    {
      id: 1,
      first_name: "Mike",
      last_name: "Johnson",
      specialization: "Haircut Specialist",
      phone: "+1234567890",
      is_active: true,
      created_at: "2024-01-15T10:00:00Z",
    },
    {
      id: 2,
      first_name: "Sarah",
      last_name: "Wilson",
      specialization: "Beard Grooming Expert",
      phone: "+1234567891",
      is_active: true,
      created_at: "2024-01-15T10:00:00Z",
    },
  ],
  services: [
    {
      id: 1,
      service_name: "Classic Haircut",
      description: "Traditional haircut with styling and finishing",
      duration_minutes: 30,
      price: 30.0,
      is_active: true,
      created_at: "2024-01-15T10:00:00Z",
    },
    {
      id: 2,
      service_name: "Beard Trim & Shape",
      description: "Precision beard trimming and shaping",
      duration_minutes: 20,
      price: 20.0,
      is_active: true,
      created_at: "2024-01-15T10:00:00Z",
    },
    {
      id: 3,
      service_name: "Royal Grooming Package",
      description: "Haircut, beard trim, and hot towel treatment",
      duration_minutes: 60,
      price: 65.0,
      is_active: true,
      created_at: "2024-01-15T10:00:00Z",
    },
  ],
  customers: [
    {
      id: 1,
      first_name: "John",
      last_name: "Doe",
      email: "john.doe@email.com",
      phone: "+1234567892",
      is_active: true,
      created_at: "2024-01-15T10:00:00Z",
    },
  ],
  appointments: [
    {
      id: 1,
      customer_id: 1,
      staff_id: 1,
      service_id: 1,
      appointment_date: "2024-01-20T10:00:00Z",
      status: "approved",
      is_active: true,
      created_at: "2024-01-15T10:00:00Z",
    },
  ],
};

function appReducer(state, action) {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload };
    case "SET_VIEW":
      return { ...state, currentView: action.payload };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "ADD_APPOINTMENT":
      return {
        ...state,
        appointments: [...state.appointments, action.payload],
      };
    case "UPDATE_APPOINTMENT_STATUS":
      return {
        ...state,
        appointments: state.appointments.map((apt) =>
          apt.id === action.payload.id
            ? { ...apt, status: action.payload.status }
            : apt
        ),
      };
    case "ADD_STAFF":
      return { ...state, staff: [...state.staff, action.payload] };
    case "UPDATE_STAFF_STATUS":
      return {
        ...state,
        staff: state.staff.map((staff) =>
          staff.id === action.payload.id
            ? { ...staff, is_active: action.payload.is_active }
            : staff
        ),
      };
    case "ADD_SERVICE":
      return { ...state, services: [...state.services, action.payload] };
    case "UPDATE_SERVICE_STATUS":
      return {
        ...state,
        services: state.services.map((service) =>
          service.id === action.payload.id
            ? { ...service, is_active: action.payload.is_active }
            : service
        ),
      };
    case "ADD_CUSTOMER":
      return { ...state, customers: [...state.customers, action.payload] };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, {
    ...initialState,
    ...mockData,
  });

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
