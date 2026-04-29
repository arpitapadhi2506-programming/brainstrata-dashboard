import { NavLink } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-white shadow-md p-5">
      <h1 className="text-xl font-bold mb-6">BrainStrata</h1>

      <ul className="space-y-4">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-indigo-600 font-semibold" : ""
            }
          >
            Dashboard
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/courses"
            className={({ isActive }) =>
              isActive ? "text-indigo-600 font-semibold" : ""
            }
          >
            Courses
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/progress"
            className={({ isActive }) =>
              isActive ? "text-indigo-600 font-semibold" : ""
            }
          >
            Progress
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/settings"
            className={({ isActive }) =>
              isActive ? "text-indigo-600 font-semibold" : ""
            }
          >
            Settings
          </NavLink>
        </li>
      </ul>
    </div>
  );
}