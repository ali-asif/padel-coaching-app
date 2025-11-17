import DrillCard from "@/components/DrillCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { useState } from "react";
import drillImage1 from "@assets/generated_images/Forehand_volley_technique_demo_99af9b33.png";
import drillImage2 from "@assets/generated_images/Overhead_smash_technique_demo_6e11579d.png";

export default function DrillsLibrary() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  const categories = ["All", "Serving", "Volleys", "Strategy", "Footwork", "Defense"];
  const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

  const drills = [
    {
      title: "Perfect Forehand Volley",
      thumbnail: drillImage1,
      difficulty: "Beginner" as const,
      duration: "12 min",
      category: "Volleys",
    },
    {
      title: "Overhead Smash Technique",
      thumbnail: drillImage2,
      difficulty: "Intermediate" as const,
      duration: "15 min",
      category: "Serving",
    },
    {
      title: "Advanced Wall Play",
      thumbnail: drillImage1,
      difficulty: "Advanced" as const,
      duration: "20 min",
      category: "Strategy",
    },
    {
      title: "Backhand Cross-Court",
      thumbnail: drillImage2,
      difficulty: "Intermediate" as const,
      duration: "14 min",
      category: "Volleys",
    },
    {
      title: "Serve & Volley Combo",
      thumbnail: drillImage1,
      difficulty: "Advanced" as const,
      duration: "18 min",
      category: "Serving",
    },
    {
      title: "Quick Feet Drills",
      thumbnail: drillImage2,
      difficulty: "Beginner" as const,
      duration: "10 min",
      category: "Footwork",
    },
  ];

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold mb-2">Training Drills Library</h1>
          <p className="text-muted-foreground">Master your technique with professional video drills</p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search drills..."
              className="pl-10"
              data-testid="input-search-drills"
            />
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2">
              <p className="text-sm font-medium">Category</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    data-testid={`button-category-${category.toLowerCase()}`}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium">Difficulty</p>
              <div className="flex flex-wrap gap-2">
                {difficulties.map((difficulty) => (
                  <Badge
                    key={difficulty}
                    variant={selectedDifficulty === difficulty ? "default" : "outline"}
                    className="cursor-pointer hover-elevate"
                    onClick={() => setSelectedDifficulty(difficulty)}
                  >
                    {difficulty}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {drills.map((drill, idx) => (
            <DrillCard key={idx} {...drill} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" data-testid="button-load-more">
            Load More Drills
          </Button>
        </div>
      </div>
    </div>
  );
}
