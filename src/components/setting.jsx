import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <div className="p-6 max-w-3xl">
      <h1 className="text-2xl font-semibold mb-6">Settings ⚙️</h1>

      {/* Profile Section */}
      <div className="bg-white p-5 rounded-2xl shadow-sm mb-6">
        <h2 className="font-semibold mb-4">Profile</h2>

        <div className="grid grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            defaultValue="Arpita Padhi"
            className="border p-2 rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            defaultValue="arpita@email.com"
            className="border p-2 rounded-lg"
          />
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white p-5 rounded-2xl shadow-sm mb-6">
        <h2 className="font-semibold mb-4">Preferences</h2>

        <div className="flex justify-between items-center mb-4">
          <span>Enable Notifications</span>
          <button
            onClick={() => setNotifications(!notifications)}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
              notifications ? "bg-indigo-600" : "bg-gray-300"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                notifications ? "translate-x-6" : ""
              }`}
            ></div>
          </button>
        </div>

        <div className="flex justify-between items-center">
          <span>Dark Mode</span>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`w-12 h-6 flex items-center rounded-full p-1 transition ${
              darkMode ? "bg-indigo-600" : "bg-gray-300"
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition ${
                darkMode ? "translate-x-6" : ""
              }`}
            ></div>
          </button>
        </div>
      </div>

      {/* Password */}
      <div className="bg-white p-5 rounded-2xl shadow-sm mb-6">
        <h2 className="font-semibold mb-4">Change Password</h2>

        <div className="space-y-3">
          <input
            type="password"
            placeholder="Current Password"
            className="w-full border p-2 rounded-lg"
          />
          <input
            type="password"
            placeholder="New Password"
            className="w-full border p-2 rounded-lg"
          />
        </div>
      </div>

      {/* Save Button */}
      <button className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition">
        Save Changes
      </button>
    </div>
  );
}