import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Star, Calendar } from "lucide-react";

interface CoachCardProps {
  name: string;
  image: string;
  rating: number;
  reviews: number;
  specialties: string[];
  languages: string[];
  hourlyRate: number;
}

export default function CoachCard({ 
  name, 
  image, 
  rating, 
  reviews, 
  specialties, 
  languages,
  hourlyRate 
}: CoachCardProps) {
  return (
    <Card className="p-6 hover-elevate active-elevate-2 transition-all cursor-pointer" data-testid={`card-coach-${name.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start gap-4 mb-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={image} alt={name} />
          <AvatarFallback>{name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-1" data-testid={`text-coach-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>{name}</h3>
          <div className="flex items-center gap-1 mb-2">
            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-sm">{rating}</span>
            <span className="text-xs text-muted-foreground">({reviews} reviews)</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {languages.map((lang) => (
              <Badge key={lang} variant="secondary" className="text-xs">
                {lang}
              </Badge>
            ))}
          </div>
        </div>
      </div>
      
      <div className="mb-4">
        <p className="text-sm text-muted-foreground mb-2">Specialties</p>
        <div className="flex flex-wrap gap-2">
          {specialties.map((specialty) => (
            <Badge key={specialty} variant="outline" className="text-xs">
              {specialty}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div>
          <span className="text-2xl font-bold">${hourlyRate}</span>
          <span className="text-sm text-muted-foreground">/hour</span>
        </div>
        <Button size="sm" data-testid={`button-book-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          <Calendar className="h-4 w-4 mr-2" />
          Book Session
        </Button>
      </div>
    </Card>
  );
}
