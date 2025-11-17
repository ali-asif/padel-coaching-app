import StatsCard from "../StatsCard";
import { Calendar, Clock, TrendingUp, Trophy } from "lucide-react";

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8">
      <StatsCard
        icon={Calendar}
        label="Sessions Completed"
        value={24}
        subtext="This month"
        trend="up"
      />
      <StatsCard
        icon={Clock}
        label="Hours Trained"
        value="32.5"
        subtext="+8.2 from last month"
        trend="up"
      />
      <StatsCard
        icon={TrendingUp}
        label="Skill Level"
        value="Advanced"
        subtext="Top 15%"
      />
      <StatsCard
        icon={Trophy}
        label="Next Session"
        value="Tomorrow"
        subtext="2:00 PM with Coach Maria"
      />
    </div>
  );
}
