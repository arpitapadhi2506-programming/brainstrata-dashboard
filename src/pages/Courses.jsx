import ProgressCard from "../components/ProgressCard";
import BackButton from "../components/BackButton";

export default function Courses() {
  const courses = [
    {
      title: "React Basics",
      value: "12 Lessons",
      percent: 60,
      change: "+8%",
    },
    {
      title: "JavaScript Advanced",
      value: "20 Lessons",
      percent: 80,
      change: "+12%",
    },
    {
      title: "Node.js",
      value: "15 Lessons",
      percent: 40,
      change: "+5%",
    },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <BackButton />

      <h1 className="text-2xl font-semibold mb-6">My Courses 📚</h1>

      {/* Grid Layout */}
      <div className="grid grid-cols-3 gap-6">
        {courses.map((course, index) => (
          <ProgressCard
            key={index}
            title={course.title}
            value={course.value}
            percent={course.percent}
            change={course.change}
          />
        ))}
      </div>
    </div>
  );
}