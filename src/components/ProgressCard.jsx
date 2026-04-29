import { TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
} from "recharts";

export default function ProgressCard({
  title,
  value,
  percent = 70,
  change = "+12%",
}) {
  const [animatedPercent, setAnimatedPercent] = useState(0);
  const [data, setData] = useState([
    { v: 10 },
    { v: 20 },
    { v: 30 },
    { v: 25 },
    { v: 40 },
  ]);

  // Animate circular progress
  useEffect(() => {
    let p = 0;
    const interval = setInterval(() => {
      p += 1;
      if (p >= percent) clearInterval(interval);
      setAnimatedPercent(p);
    }, 15);

    return () => clearInterval(interval);
  }, [percent]);

  // Fake live chart update
  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) => [
        ...prev.slice(1),
        { v: Math.floor(Math.random() * 50) + 10 },
      ]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const radius = 40;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - (animatedPercent / 100) * circumference;

  return (
    <div className="bg-white dark:bg-gray-900 p-5 rounded-2xl shadow-sm hover:shadow-xl transition duration-300 w-full">
      
      {/* Top */}
      <div className="flex justify-between items-center">
        <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>

        <div className="bg-indigo-100 dark:bg-indigo-900 text-indigo-600 p-2 rounded-lg">
          <TrendingUp size={16} />
        </div>
      </div>

      {/* Middle Section */}
      <div className="flex items-center justify-between mt-4">
        
        {/* Circular Progress */}
        <div className="relative w-24 h-24">
          <svg height="100" width="100">
            <circle
              stroke="#e5e7eb"
              fill="transparent"
              strokeWidth={stroke}
              r={normalizedRadius}
              cx="50"
              cy="50"
            />
            <circle
              stroke="url(#gradient)"
              fill="transparent"
              strokeWidth={stroke}
              strokeDasharray={circumference}
              style={{ strokeDashoffset }}
              strokeLinecap="round"
              r={normalizedRadius}
              cx="50"
              cy="50"
            />

            {/* Gradient */}
            <defs>
              <linearGradient id="gradient">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold">
            {animatedPercent}%
          </div>
        </div>

        {/* Value */}
        <div>
          <h2 className="text-2xl font-bold dark:text-white">
            {value}
          </h2>
          <p className="text-green-500 text-sm flex items-center gap-1">
            <TrendingUp size={14} /> {change}
          </p>
        </div>
      </div>

      {/* Mini Chart */}
      <div className="h-20 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <Line
              type="monotone"
              dataKey="v"
              stroke="#6366f1"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}