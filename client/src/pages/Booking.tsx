import CoachCard from "@/components/CoachCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import coachImage1 from "@assets/generated_images/Male_padel_coach_portrait_774e6aff.png";
import coachImage2 from "@assets/generated_images/Female_padel_coach_portrait_03b093e1.png";
import coachImage3 from "@assets/generated_images/Senior_coach_portrait_a5a0a7c4.png";

export default function Booking() {
  const [selectedDate, setSelectedDate] = useState(15);

  const timeSlots = [
    "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
    "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM"
  ];

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold mb-2">Book a Session</h1>
          <p className="text-muted-foreground">Choose your coach and preferred time slot</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <Card className="p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-lg">December 2024</h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" data-testid="button-prev-month">
                    <ChevronLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" data-testid="button-next-month">
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-2 mb-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(day)}
                    className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-colors hover-elevate ${
                      selectedDate === day
                        ? 'bg-primary text-primary-foreground'
                        : day < 15
                        ? 'text-muted-foreground cursor-not-allowed'
                        : 'hover:bg-muted'
                    }`}
                    disabled={day < 15}
                    data-testid={`button-date-${day}`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">Available Time Slots - Dec {selectedDate}</h3>
              <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                {timeSlots.map((slot, idx) => {
                  const isAvailable = idx % 3 !== 0;
                  return (
                    <Button
                      key={slot}
                      variant={isAvailable ? "outline" : "ghost"}
                      disabled={!isAvailable}
                      className="h-12"
                      data-testid={`button-timeslot-${slot.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {slot}
                    </Button>
                  );
                })}
              </div>
            </Card>
          </div>

          <div>
            <Card className="p-6 mb-6">
              <h3 className="font-semibold text-lg mb-4">Filters</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Skill Level</p>
                  <div className="flex flex-wrap gap-2">
                    {["Beginner", "Intermediate", "Advanced"].map(level => (
                      <Badge key={level} variant="outline" className="cursor-pointer hover-elevate">
                        {level}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Language</p>
                  <div className="flex flex-wrap gap-2">
                    {["English", "Spanish", "Portuguese"].map(lang => (
                      <Badge key={lang} variant="outline" className="cursor-pointer hover-elevate">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-2">Selected Session</h3>
              <div className="text-sm text-muted-foreground mb-4">
                Dec {selectedDate}, 2024 at 2:00 PM
              </div>
              <Button className="w-full" data-testid="button-confirm-booking">
                Confirm Booking
              </Button>
            </Card>
          </div>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">Featured Coaches</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CoachCard
              name="Carlos Martinez"
              image={coachImage1}
              rating={4.9}
              reviews={127}
              specialties={["Serving", "Volleys", "Strategy"]}
              languages={["English", "Spanish"]}
              hourlyRate={75}
            />
            <CoachCard
              name="Maria Santos"
              image={coachImage2}
              rating={4.8}
              reviews={94}
              specialties={["Technique", "Footwork", "Doubles"]}
              languages={["English", "Portuguese"]}
              hourlyRate={70}
            />
            <CoachCard
              name="Robert Johnson"
              image={coachImage3}
              rating={5.0}
              reviews={156}
              specialties={["Advanced Play", "Competition", "Mental Game"]}
              languages={["English", "French"]}
              hourlyRate={90}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
