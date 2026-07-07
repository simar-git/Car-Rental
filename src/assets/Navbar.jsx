import React from "react";

export default function Navbar({ user, activeTab, setActiveTab, onLogout }) {
  return (
    <header className="w-full border-b border-gray-200 bg-white px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-6">
          <h2
            className="text-lg font-bold tracking-tight text-gray-900 cursor-pointer"
            onClick={() => user && setActiveTab("browse")}
          >
            Simar Car Rental's
          </h2>
          {user && (
            <div className="flex gap-4">
              <button
                onClick={() => setActiveTab("browse")}
                className={`text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === "browse"
                    ? "text-blue-600 font-bold"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Browse Cars
              </button>
              <button
                onClick={() => setActiveTab("bookings")}
                className={`text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === "bookings"
                    ? "text-blue-600 font-bold"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                My Bookings
              </button>
            </div>
          )}
        </div>

        <div>
          {user ? (
            <div className="flex items-center gap-4 text-sm">
              <span className="text-gray-600">
                Logged in as:{" "}
                <strong className="text-gray-900">
                  {user.fullName || user.email}
                </strong>
              </span>
              <button
                onClick={onLogout}
                className="rounded bg-red-600 hover:bg-red-700 px-3 py-1.5 text-xs font-bold text-white transition-colors cursor-pointer"
              >
                Logout
              </button>
            </div>
          ) : (
            <span className="text-xs text-gray-500 font-medium">
              Simple Car Rentals
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
