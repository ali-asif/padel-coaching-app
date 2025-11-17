import DrillCard from "../DrillCard";
import drillImage1 from "@assets/generated_images/Forehand_volley_technique_demo_99af9b33.png";
import drillImage2 from "@assets/generated_images/Overhead_smash_technique_demo_6e11579d.png";

export default function DrillCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
      <DrillCard
        title="Perfect Forehand Volley"
        thumbnail={drillImage1}
        difficulty="Beginner"
        duration="12 min"
        category="Volleys"
      />
      <DrillCard
        title="Overhead Smash Technique"
        thumbnail={drillImage2}
        difficulty="Intermediate"
        duration="15 min"
        category="Serving"
      />
      <DrillCard
        title="Advanced Wall Play"
        thumbnail={drillImage1}
        difficulty="Advanced"
        duration="20 min"
        category="Strategy"
      />
    </div>
  );
}
