import { CheckCircle, PlayCircle, BookOpen } from "lucide-react";

export default function RecentActivity() {
  const activities = [
    {
      icon: <CheckCircle size={18} />,
      text: "Completed JavaScript Module 3",
      time: "2 hours ago",
      color: "text-green-500",
      bg: "bg-green-100",
    },
    {
      icon: <PlayCircle size={18} />,
      text: "Watched React Hooks Video",
      time: "5 hours ago",
      color: "text-blue-500",
      bg: "bg-blue-100",
    },
    {
      icon: <BookOpen size={18} />,
      text: "Started Node.js Basics",
      time: "1 day ago",
      color: "text-purple-500",
      bg: "bg-purple-100",
    },
  ];

  return (
    <div className="mt-6 bg-white rounded-2xl shadow-sm p-5 hover:shadow-md transition">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Recent Activity</h2>
        <span className="text-xs text-green-500 flex items-center gap-1">
          ● Live
        </span>
      </div>

      {/* Activity List */}
      <div className="space-y-4">
        {activities.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition"
          >
            {/* Icon */}
            <div className={`p-2 rounded-lg ${item.bg} ${item.color}`}>
              {item.icon}
            </div>

            {/* Text */}
            <div className="flex-1">
              <p className="text-sm font-medium">{item.text}</p>
              <p className="text-xs text-gray-400">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}