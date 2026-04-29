import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import CourseCard from "./components/CourseCard";
import ProgressCard from "./components/ProgressCard";
import Settings from "./components/setting";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/courses" element={<CourseCard/>} />
      <Route path="/progress" element={<ProgressCard/>} />
      <Route path="/settings" element={<Settings/>} />
    </Routes>
  );
}

export default App;