import React from "react";

const Header = ({ user, currentView, onSwitchView, onLogout }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <div className="text-2xl text-amber-600">💈</div>
            <h1 className="ml-3 text-xl font-bold text-gray-900">
              {currentView === "admin" ? "ADMIN PANEL" : "MODERN BARBERSHOP"}
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            {user?.role === "admin" && (
              <button
                onClick={onSwitchView}
                className="text-sm text-gray-700 hover:text-amber-600 bg-gray-100 hover:bg-amber-50 px-4 py-2 rounded-lg transition-colors duration-200 font-medium"
              >
                {currentView === "admin"
                  ? "View Client Site"
                  : "View Admin Panel"}
              </button>
            )}

            <span className="text-sm text-gray-700 font-medium">
              Welcome, {user?.name}
            </span>

            <button
              onClick={onLogout}
              className="text-sm text-gray-700 hover:text-amber-600 transition-colors duration-200 font-medium"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
