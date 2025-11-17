import FeatureCard from "../FeatureCard";
import { Brain, Video, BarChart3 } from "lucide-react";

export default function FeatureCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-8">
      <FeatureCard
        icon={Brain}
        title="AI Technique Analyzer"
        description="Upload your game footage and receive instant AI-powered analysis of your technique, posture, and form with actionable insights."
      />
      <FeatureCard
        icon={Video}
        title="Live Coaching Sessions"
        description="Connect with certified padel coaches for personalized one-on-one training sessions via video call at your convenience."
      />
      <FeatureCard
        icon={BarChart3}
        title="Performance Analytics"
        description="Track your progress with detailed statistics, skill level assessments, and personalized training recommendations."
      />
    </div>
  );
}
