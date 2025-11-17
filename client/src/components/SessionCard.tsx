import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Video } from "lucide-react";

interface SessionCardProps {
  coachName: string;
  coachImage: string;
  date: string;
  time: string;
  duration: string;
  type: "Upcoming" | "Completed" | "Cancelled";
  focus: string;
}

export default function SessionCard({ 
  coachName, 
  coachImage, 
  date, 
  time, 
  duration, 
  type,
  focus 
}: SessionCardProps) {
  const statusColors = {
    Upcoming: "bg-blue-500/10 text-blue-700 dark:text-blue-400",
    Completed: "bg-green-500/10 text-green-700 dark:text-green-400",
    Cancelled: "bg-red-500/10 text-red-700 dark:text-red-400",
  };

  return (
    <Card className="p-6" data-testid={`card-session-${coachName.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-12 w-12">
            <AvatarImage src={coachImage} alt={coachName} />
            <AvatarFallback>{coachName.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
          <div>
            <h4 className="font-semibold" data-testid={`text-coach-${coachName.toLowerCase().replace(/\s+/g, '-')}`}>{coachName}</h4>
            <p className="text-sm text-muted-foreground">{focus}</p>
          </div>
        </div>
        <Badge className={statusColors[type]}>{type}</Badge>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span>{date}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span>{time} ({duration})</span>
        </div>
      </div>

      {type === "Upcoming" && (
        <div className="flex gap-2">
          <Button size="sm" className="flex-1" data-testid="button-join-session">
            <Video className="h-4 w-4 mr-2" />
            Join Session
          </Button>
          <Button size="sm" variant="outline" data-testid="button-reschedule">
            Reschedule
          </Button>
        </div>
      )}
    </Card>
  );
}
