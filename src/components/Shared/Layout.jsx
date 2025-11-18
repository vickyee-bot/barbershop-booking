import React from "react";
import { useApp } from "../../contexts/AppContext";
import Header from "./Header";

const Layout = ({ children }) => {
  const { state, dispatch } = useApp();
  const { user, currentView } = state;

  const switchView = () => {
    const newView = currentView === "client" ? "admin" : "client";
    dispatch({ type: "SET_VIEW", payload: newView });
  };

  const handleLogout = () => {
    dispatch({ type: "SET_USER", payload: null });
    dispatch({ type: "SET_VIEW", payload: "client" });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header
        user={user}
        currentView={currentView}
        onSwitchView={switchView}
        onLogout={handleLogout}
      />
      {children}
    </div>
  );
};

export default Layout;
