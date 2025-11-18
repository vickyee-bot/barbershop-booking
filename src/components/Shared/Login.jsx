import React, { useState } from "react";
import { useApp } from "../../contexts/AppContext";

const Login = () => {
  const { dispatch } = useApp();
  const [isAdmin, setIsAdmin] = useState(false);
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();

    if (isAdmin) {
      // Simple admin authentication
      if (
        credentials.email === "admin@barbershop.com" &&
        credentials.password === "admin123"
      ) {
        dispatch({
          type: "SET_USER",
          payload: {
            id: 1,
            name: "Administrator",
            email: credentials.email,
            role: "admin",
          },
        });
        dispatch({ type: "SET_VIEW", payload: "admin" });
      } else {
        alert(
          "Invalid admin credentials. Use: admin@barbershop.com / admin123"
        );
      }
    } else {
      // Client view - no login required
      dispatch({
        type: "SET_USER",
        payload: {
          id: null,
          name: "Customer",
          role: "client",
        },
      });
      dispatch({ type: "SET_VIEW", payload: "client" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="text-center">
          <div className="flex justify-center items-center mb-4">
            <div className="text-4xl text-amber-600">💈</div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900">
            MODERN BARBERSHOP
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Professional Grooming Services
          </p>
        </div>

        <div className="mt-8 bg-white py-8 px-6 shadow-lg sm:rounded-2xl sm:px-10 border border-gray-200">
          {/* Role Selection */}
          <div className="mb-8">
            <label className="block text-sm font-medium text-gray-700 mb-4 text-center">
              I want to:
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setIsAdmin(false)}
                className={`p-4 border-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  !isAdmin
                    ? "border-amber-500 bg-amber-50 text-amber-700 shadow-sm"
                    : "border-gray-300 text-gray-700 hover:border-amber-300 hover:bg-amber-25"
                }`}
              >
                <div className="text-2xl mb-2">📅</div>
                Book a Service
                <div className="text-xs text-gray-500 mt-1">Customer</div>
              </button>
              <button
                type="button"
                onClick={() => setIsAdmin(true)}
                className={`p-4 border-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  isAdmin
                    ? "border-amber-500 bg-amber-50 text-amber-700 shadow-sm"
                    : "border-gray-300 text-gray-700 hover:border-amber-300 hover:bg-amber-25"
                }`}
              >
                <div className="text-2xl mb-2">👨‍💼</div>
                Manage Business
                <div className="text-xs text-gray-500 mt-1">Administrator</div>
              </button>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {isAdmin && (
              <>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Admin Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={credentials.email}
                    onChange={(e) =>
                      setCredentials({ ...credentials, email: e.target.value })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    placeholder="admin@barbershop.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    required
                    value={credentials.password}
                    onChange={(e) =>
                      setCredentials({
                        ...credentials,
                        password: e.target.value,
                      })
                    }
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    placeholder="admin123"
                  />
                </div>

                <div className="text-xs text-amber-800 bg-amber-50 p-3 rounded-lg border border-amber-200">
                  <strong>Demo Credentials:</strong>
                  <br />
                  Email: admin@barbershop.com
                  <br />
                  Password: admin123
                </div>
              </>
            )}

            <div>
              <button
                type="submit"
                className="w-full bg-amber-600 hover:bg-amber-700 text-white py-3 px-4 rounded-lg font-semibold text-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
              >
                {isAdmin ? "Admin Login" : "Continue as Customer"}
              </button>
            </div>
          </form>

          {!isAdmin && (
            <div className="mt-6 text-center text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
              No login required. Book your appointment in just a few clicks!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
