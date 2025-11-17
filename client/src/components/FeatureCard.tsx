import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <Card className="p-8 hover-elevate active-elevate-2 transition-all duration-300 cursor-pointer group">
      <div className="flex items-center justify-center mb-6">
        <div className="p-4 rounded-2xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
          <Icon className="h-8 w-8 text-primary" />
        </div>
      </div>
      <h3 className="text-xl font-semibold mb-3 text-center">{title}</h3>
      <p className="text-muted-foreground text-center leading-relaxed">{description}</p>
    </Card>
  );
}
