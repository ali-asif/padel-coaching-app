import CoachCard from "../CoachCard";
import coachImage1 from "@assets/generated_images/Male_padel_coach_portrait_774e6aff.png";
import coachImage2 from "@assets/generated_images/Female_padel_coach_portrait_03b093e1.png";
import coachImage3 from "@assets/generated_images/Senior_coach_portrait_a5a0a7c4.png";

export default function CoachCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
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
  );
}
