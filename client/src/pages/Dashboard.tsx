import StatsCard from "@/components/StatsCard";
import SessionCard from "@/components/SessionCard";
import { Calendar, Clock, TrendingUp, Trophy, Activity } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import coachImage1 from "@assets/generated_images/Male_padel_coach_portrait_774e6aff.png";
import coachImage2 from "@assets/generated_images/Female_padel_coach_portrait_03b093e1.png";

export default function Dashboard() {
  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold mb-2">Welcome back, Alex!</h1>
          <p className="text-muted-foreground">Here's your training overview</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2 p-6">
            <h3 className="font-semibold text-lg mb-6">Skill Progress</h3>
            <div className="space-y-6">
              {[
                { skill: "Serving", progress: 85, color: "bg-primary" },
                { skill: "Volleys", progress: 72, color: "bg-chart-2" },
                { skill: "Footwork", progress: 68, color: "bg-chart-3" },
                { skill: "Strategy", progress: 78, color: "bg-chart-4" },
              ].map(({ skill, progress, color }) => (
                <div key={skill}>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">{skill}</span>
                    <span className="text-sm text-muted-foreground">{progress}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-lg mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {[
                { action: "Completed session", time: "2 hours ago", icon: Activity },
                { action: "AI analysis uploaded", time: "1 day ago", icon: TrendingUp },
                { action: "Booked new session", time: "2 days ago", icon: Calendar },
                { action: "Watched drill video", time: "3 days ago", icon: Activity },
              ].map(({ action, time, icon: Icon }, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-muted">
                    <Icon className="h-4 w-4 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{action}</p>
                    <p className="text-xs text-muted-foreground">{time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">Upcoming Sessions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SessionCard
              coachName="Maria Santos"
              coachImage={coachImage2}
              date="Tomorrow, Dec 18"
              time="2:00 PM"
              duration="60 min"
              type="Upcoming"
              focus="Serving Technique"
            />
            <SessionCard
              coachName="Carlos Martinez"
              coachImage={coachImage1}
              date="Dec 20"
              time="4:00 PM"
              duration="45 min"
              type="Upcoming"
              focus="Advanced Strategy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
