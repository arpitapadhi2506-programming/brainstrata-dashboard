import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import CourseCard from "../components/CourseCard";
import ProgressCard from "../components/ProgressCard";
import RecentActivity from "../components/RecentActivity";
import { Menu } from "lucide-react";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex bg-gray-100 min-h-screen">
      
      {/* Sidebar */}
      <div
        className={`fixed z-40 inset-y-0 left-0 transform bg-white w-64 shadow-lg transition-transform duration-300 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
        md:translate-x-0 md:static md:inset-0`}
      >
        <Sidebar />
      </div>

      {/* Overlay (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-6">
        
        {/* Header with Menu */}
        <div className="flex items-center justify-between">
          <button
            className="md:hidden p-2 bg-white rounded-lg shadow"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={20} />
          </button>

          <Header />
        </div>

        {/* Primary Action */}
        <div className="bg-indigo-600 text-white p-5 md:p-6 rounded-xl mt-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h2 className="text-lg md:text-xl font-semibold">
              Continue Learning
            </h2>
            <p className="text-sm opacity-80">
              Resume your JavaScript course
            </p>
          </div>

          <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-medium w-full md:w-auto">
            Resume
          </button>
        </div>

        {/* Progress Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
          <ProgressCard title="Courses Enrolled" value="5" percent={70} />
          <ProgressCard title="Completed" value="2" percent={40} />
          <ProgressCard title="Hours Learned" value="18h" percent={60} />
        </div>

        {/* Courses */}
        <div className="mt-6">
          <h2 className="text-lg font-semibold mb-3">
            Ongoing Courses
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <CourseCard />
            <CourseCard />
            <CourseCard />
          </div>
        </div>

        {/* Activity */}
        <div className="mt-6">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
}