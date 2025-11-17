import SessionCard from "../SessionCard";
import coachImage1 from "@assets/generated_images/Male_padel_coach_portrait_774e6aff.png";
import coachImage2 from "@assets/generated_images/Female_padel_coach_portrait_03b093e1.png";

export default function SessionCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8">
      <SessionCard
        coachName="Carlos Martinez"
        coachImage={coachImage1}
        date="Tomorrow, Dec 18"
        time="2:00 PM"
        duration="60 min"
        type="Upcoming"
        focus="Serving Technique"
      />
      <SessionCard
        coachName="Maria Santos"
        coachImage={coachImage2}
        date="Yesterday, Dec 16"
        time="10:00 AM"
        duration="45 min"
        type="Completed"
        focus="Footwork & Movement"
      />
    </div>
  );
}
