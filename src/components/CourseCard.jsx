import { BookOpen, Clock } from "lucide-react";

export default function CourseCard({
  title = "React Basics",
  progress = 60,
  lessons = 12,
  duration = "4h",
}) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden group cursor-pointer">
      
      {/* Top Banner */}
      <div className="h-28 bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold text-lg">
        {title}
      </div>

      {/* Content */}
      <div className="p-4">
        
        {/* Course Info */}
        <div className="flex justify-between text-sm text-gray-500 mb-2">
          <span className="flex items-center gap-1">
            <BookOpen size={14} /> {lessons} lessons
          </span>
          <span className="flex items-center gap-1">
            <Clock size={14} /> {duration}
          </span>
        </div>

        {/* Progress */}
        <div className="mb-2">
          <div className="flex justify-between text-xs mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>

          <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Action */}
        <button className="mt-3 w-full bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition">
          Continue Learning →
        </button>
      </div>

      {/* Hover Effect Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-indigo-500/5 transition pointer-events-none"></div>
    </div>
  );
}