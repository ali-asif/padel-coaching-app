import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Upload, Video, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import { useState } from "react";

export default function AIAnalyzer() {
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);

  const handleFileSelect = () => {
    setUploadedFile("sample-video.mp4");
    console.log("File upload triggered");
  };

  return (
    <div className="min-h-screen p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-4xl font-bold mb-2">AI Technique Analyzer</h1>
          <p className="text-muted-foreground">Upload your game footage for instant AI-powered analysis</p>
        </div>

        {!uploadedFile ? (
          <Card className="p-12 border-dashed border-2">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                <Upload className="h-10 w-10 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Upload Your Video</h3>
              <p className="text-muted-foreground mb-6">
                Supports MP4, MOV, AVI (max 100MB)
              </p>
              <Button onClick={handleFileSelect} data-testid="button-upload-video">
                <Upload className="mr-2 h-4 w-4" />
                Choose File
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-lg bg-primary/10">
                  <Video className="h-6 w-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-1">{uploadedFile}</h3>
                  <p className="text-sm text-muted-foreground">Analysis completed</p>
                </div>
                <Badge className="bg-green-500/10 text-green-700 dark:text-green-400">
                  Analyzed
                </Badge>
              </div>

              <div className="aspect-video bg-muted rounded-lg mb-6 flex items-center justify-center">
                <div className="text-center">
                  <Video className="h-16 w-16 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Video preview would appear here</p>
                </div>
              </div>

              <Button variant="outline" onClick={() => setUploadedFile(null)} data-testid="button-upload-new">
                Upload New Video
              </Button>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">Overall Score</h4>
                  <div className="text-3xl font-bold text-primary">82</div>
                </div>
                <div className="text-sm text-muted-foreground">
                  Good technique with room for improvement
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">Posture</h4>
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="text-sm text-muted-foreground">
                  Excellent body positioning
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">Follow-through</h4>
                  <AlertCircle className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="text-sm text-muted-foreground">
                  Needs slight adjustment
                </div>
              </Card>
            </div>

            <Card className="p-6">
              <h3 className="font-semibold text-lg mb-4">AI Recommendations</h3>
              <div className="space-y-4">
                {[
                  {
                    title: "Improve Follow-through",
                    desc: "Extend your arm fully after contact for more power and accuracy",
                    severity: "medium",
                  },
                  {
                    title: "Footwork Enhancement",
                    desc: "Focus on split-step timing when approaching the net",
                    severity: "low",
                  },
                  {
                    title: "Excellent Grip",
                    desc: "Your continental grip is spot-on for volleys",
                    severity: "success",
                  },
                ].map((rec, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50">
                    {rec.severity === "success" ? (
                      <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                    ) : rec.severity === "medium" ? (
                      <AlertCircle className="h-5 w-5 text-yellow-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <h4 className="font-medium mb-1">{rec.title}</h4>
                      <p className="text-sm text-muted-foreground">{rec.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
