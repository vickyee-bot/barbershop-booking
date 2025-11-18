import React from "react";
import { AppProvider, useApp } from "./contexts/AppContext";
import Layout from "./components/Shared/Layout";
import ClientBooking from "./components/Client/BookingWizard";
import AdminDashboard from "./components/Admin/Dashboard";
import Login from "./components/Shared/Login";
import LandingPage from "./components/LandingPage";

function AppContent() {
  const { state } = useApp();
  const { user, currentView } = state;

  // Show landing page if no user is set
  if (!user) {
    return <LandingPage />;
  }

  return (
    <Layout>
      {currentView === "client" ? <ClientBooking /> : <AdminDashboard />}
    </Layout>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
